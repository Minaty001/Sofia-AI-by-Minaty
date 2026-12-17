"""Analytics Service - Business Logic for Tracking & Aggregations"""

import os
from datetime import datetime, date, timedelta
from typing import Optional, List, Dict, Any
from uuid import UUID, uuid4
import secrets

from sqlalchemy import select, func, and_, or_, text
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.dialects.postgresql import insert

from datacenter.models import (
    User, Session, TokenUsage, FeatureEvent, InstallEvent,
    RetentionCohort, ThreatLog, IPBlock
)
from datacenter.redis_client import (
    get_redis, cache_session, get_cached_session, delete_session,
    update_user_heartbeat, get_user_heartbeat,
    increment_dau, get_dau_estimate,
    add_daily_tokens, get_daily_tokens,
    cache_blocklist, get_cached_blocklist, invalidate_blocklist_cache,
    cache_geoip, get_cached_geoip,
)


class AnalyticsService:
    """Core analytics business logic"""

    def __init__(self, db: AsyncSession):
        self.db = db

    # ========== User Management ==========

    async def register_install(
        self,
        device_id: str,
        platform: str,
        app_version: Optional[str] = None,
        os_version: Optional[str] = None,
        event_type: str = "install",
        client_ip: Optional[str] = None,
        country: Optional[str] = None,
    ) -> tuple[User, bool]:
        """Register or update user install event"""
        # Try to find existing user
        stmt = select(User).where(User.device_id == device_id)
        result = await self.db.execute(stmt)
        user = result.scalar_one_or_none()

        is_new = False
        if not user:
            is_new = True
            user = User(
                device_id=device_id,
                platform=platform,
                app_version=app_version,
                os_version=os_version,
            )
            self.db.add(user)
            await self.db.flush()

        # Update user info
        user.platform = platform
        user.app_version = app_version
        user.os_version = os_version
        user.last_seen_at = datetime.utcnow()
        user.is_active = True

        if event_type == "uninstall":
            user.is_active = False
            user.uninstalled_at = datetime.utcnow()

        # Record install event
        install_event = InstallEvent(
            user_id=user.id,
            event_type=event_type,
            app_version=app_version,
            os_version=os_version,
            client_ip=client_ip,
            country=country,
        )
        self.db.add(install_event)

        await self.db.commit()
        await self.db.refresh(user)

        return user, is_new

    async def get_user_by_device_id(self, device_id: str) -> Optional[User]:
        """Get user by device ID"""
        stmt = select(User).where(User.device_id == device_id)
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def update_user_heartbeat(self, user_id: UUID) -> None:
        """Update user's last seen and Redis heartbeat"""
        stmt = (
            select(User)
            .where(User.id == user_id)
        )
        result = await self.db.execute(stmt)
        user = result.scalar_one_or_none()
        if user:
            user.last_seen_at = datetime.utcnow()
            await self.db.commit()
            await update_user_heartbeat(str(user_id))

    # ========== Session Management ==========

    async def start_session(
        self,
        user_id: UUID,
        client_ip: Optional[str] = None,
        user_agent: Optional[str] = None,
        geo_data: Optional[Dict[str, Any]] = None,
    ) -> Session:
        """Start a new session"""
        session = Session(
            user_id=user_id,
            client_ip=client_ip,
            user_agent=user_agent,
        )
        if geo_data:
            session.country = geo_data.get("country")
            session.city = geo_data.get("city")
            session.isp = geo_data.get("isp")
            session.asn = geo_data.get("asn")

        self.db.add(session)
        await self.db.commit()
        await self.db.refresh(session)

        # Cache session
        await cache_session(str(session.id), {
            "user_id": str(user_id),
            "started_at": session.started_at.isoformat(),
        })

        return session

    async def end_session(
        self,
        session_id: UUID,
        message_count: int = 0,
        voice_call_sec: int = 0,
        video_call_sec: int = 0,
        fer_detections: int = 0,
        gifts_sent: int = 0,
        mods_used: Optional[List[str]] = None,
    ) -> Optional[Session]:
        """End a session with metrics"""
        stmt = select(Session).where(Session.id == session_id)
        result = await self.db.execute(stmt)
        session = result.scalar_one_or_none()

        if not session:
            return None

        session.ended_at = datetime.utcnow()
        session.duration_sec = int((session.ended_at - session.started_at).total_seconds())
        session.message_count = message_count
        session.voice_call_sec = voice_call_sec
        session.video_call_sec = video_call_sec
        session.fer_detections = fer_detections
        session.gifts_sent = gifts_sent
        session.mods_used = mods_used or []

        await self.db.commit()
        await delete_session(str(session_id))

        return session

    async def get_active_session(self, session_id: UUID) -> Optional[Session]:
        """Get active session"""
        stmt = select(Session).where(Session.id == session_id)
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    # ========== Feature Events ==========

    async def log_feature_event(
        self,
        user_id: UUID,
        session_id: Optional[UUID],
        event_type: str,
        event_subtype: Optional[str] = None,
        duration_ms: Optional[int] = None,
        success: bool = True,
        error_code: Optional[str] = None,
        metadata: Optional[Dict[str, Any]] = None,
    ) -> FeatureEvent:
        """Log a feature usage event"""
        event = FeatureEvent(
            user_id=user_id,
            session_id=session_id,
            event_type=event_type,
            event_subtype=event_subtype,
            duration_ms=duration_ms,
            success=success,
            error_code=error_code,
            metadata=metadata or {},
        )
        self.db.add(event)
        await self.db.commit()
        return event

    # ========== Token Usage ==========

    async def log_token_usage(
        self,
        user_id: UUID,
        provider: str,
        model: str,
        prompt_tokens: int = 0,
        completion_tokens: int = 0,
        request_count: int = 1,
        error_count: int = 0,
        session_id: Optional[UUID] = None,
    ) -> TokenUsage:
        """Log token usage (upsert by user/provider/model/date)"""
        today = date.today()
        total = prompt_tokens + completion_tokens

        # Upsert using PostgreSQL ON CONFLICT
        stmt = insert(TokenUsage).values(
            user_id=user_id,
            session_id=session_id,
            provider=provider,
            model=model,
            date=today,
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total,
            request_count=request_count,
            error_count=error_count,
        ).on_conflict_do_update(
            index_elements=["user_id", "provider", "model", "date"],
            set_={
                "prompt_tokens": TokenUsage.prompt_tokens + prompt_tokens,
                "completion_tokens": TokenUsage.completion_tokens + completion_tokens,
                "total_tokens": TokenUsage.total_tokens + total,
                "request_count": TokenUsage.request_count + request_count,
                "error_count": TokenUsage.error_count + error_count,
            }
        )
        await self.db.execute(stmt)
        await self.db.commit()

        # Also update Redis for quick access
        await add_daily_tokens(str(user_id), today.isoformat(), total)

        return TokenUsage(
            user_id=user_id,
            session_id=session_id,
            provider=provider,
            model=model,
            date=today,
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total,
            request_count=request_count,
            error_count=error_count,
        )

    # ========== Dashboard Aggregations ==========

    async def get_dashboard_summary(
        self,
        from_date: Optional[date] = None,
        to_date: Optional[date] = None,
        group_by: str = "day",
    ) -> Dict[str, Any]:
        """Get comprehensive dashboard summary"""
        if not from_date:
            from_date = date.today() - timedelta(days=30)
        if not to_date:
            to_date = date.today()

        # DAU from Redis (HyperLogLog) or DB
        dau_points = []
        current = from_date
        while current <= to_date:
            count = await get_dau_estimate(current.isoformat())
            if count == 0:
                # Fallback to DB
                stmt = select(func.count(User.id)).where(
                    and_(
                        User.first_seen_at <= current,
                        or_(User.uninstalled_at.is_(None), User.uninstalled_at >= current),
                        User.last_seen_at >= current,
                    )
                )
                result = await self.db.execute(stmt)
                count = result.scalar() or 0
            dau_points.append({"date": current, "count": count})
            current += timedelta(days=1)

        # MAU (unique users in last 30 days)
        mau_stmt = select(func.count(User.id)).where(
            User.last_seen_at >= datetime.utcnow() - timedelta(days=30)
        )
        mau_result = await self.db.execute(mau_stmt)
        mau = mau_result.scalar() or 0

        # Total users
        total_stmt = select(func.count(User.id))
        total_result = await self.db.execute(total_stmt)
        total_users = total_result.scalar() or 0

        # New installs in period
        installs_stmt = select(func.count(InstallEvent.id)).where(
            and_(
                InstallEvent.event_type == "install",
                InstallEvent.timestamp >= from_date,
                InstallEvent.timestamp <= to_date + timedelta(days=1),
            )
        )
        installs_result = await self.db.execute(installs_stmt)
        new_installs = installs_result.scalar() or 0

        # Uninstalls in period
        uninstalls_stmt = select(func.count(InstallEvent.id)).where(
            and_(
                InstallEvent.event_type == "uninstall",
                InstallEvent.timestamp >= from_date,
                InstallEvent.timestamp <= to_date + timedelta(days=1),
            )
        )
        uninstalls_result = await self.db.execute(uninstalls_stmt)
        uninstalls = uninstalls_result.scalar() or 0

        # Sessions summary
        sessions_stmt = select(
            func.count(Session.id),
            func.avg(Session.duration_sec),
            func.avg(Session.message_count),
        ).where(
            and_(
                Session.started_at >= from_date,
                Session.started_at <= to_date + timedelta(days=1),
            )
        )
        sessions_result = await self.db.execute(sessions_stmt)
        sessions_data = sessions_result.one()

        # Retention (simplified - would use materialized view in production)
        retention = await self._calculate_retention()

        # Tokens by provider
        tokens_stmt = select(
            TokenUsage.provider,
            func.sum(TokenUsage.total_tokens),
        ).where(
            and_(
                TokenUsage.date >= from_date,
                TokenUsage.date <= to_date,
            )
        ).group_by(TokenUsage.provider)
        tokens_result = await self.db.execute(tokens_stmt)
        tokens_by_provider = {row[0]: row[1] or 0 for row in tokens_result.all()}

        # Feature usage
        features_stmt = select(
            FeatureEvent.event_type,
            func.count(FeatureEvent.id),
        ).where(
            and_(
                FeatureEvent.timestamp >= from_date,
                FeatureEvent.timestamp <= to_date + timedelta(days=1),
            )
        ).group_by(FeatureEvent.event_type)
        features_result = await self.db.execute(features_stmt)
        feature_usage = {row[0]: row[1] for row in features_result.all()}

        # Churn indicators
        inactive_7d_stmt = select(func.count(User.id)).where(
            and_(
                User.is_active == True,
                User.last_seen_at < datetime.utcnow() - timedelta(days=7),
            )
        )
        inactive_30d_stmt = select(func.count(User.id)).where(
            and_(
                User.is_active == True,
                User.last_seen_at < datetime.utcnow() - timedelta(days=30),
            )
        )
        inactive_7d = (await self.db.execute(inactive_7d_stmt)).scalar() or 0
        inactive_30d = (await self.db.execute(inactive_30d_stmt)).scalar() or 0

        return {
            "dau": dau_points,
            "mau": mau,
            "total_users": total_users,
            "new_installs": new_installs,
            "uninstalls": uninstalls,
            "sessions": {
                "total": sessions_data[0] or 0,
                "avg_duration_sec": float(sessions_data[1]) if sessions_data[1] else None,
                "avg_messages": float(sessions_data[2]) if sessions_data[2] else None,
            },
            "retention": retention,
            "tokens_by_provider": tokens_by_provider,
            "feature_usage": feature_usage,
            "churn_indicators": {
                "inactive_7d": inactive_7d,
                "inactive_30d": inactive_30d,
            },
        }

    async def _calculate_retention(self) -> Dict[str, Optional[float]]:
        """Calculate day 1, 7, 30 retention (simplified)"""
        # This is a simplified version - in production use materialized views
        try:
            day1_stmt = text("""
                SELECT
                    COUNT(DISTINCT u.id) as total,
                    COUNT(DISTINCT CASE WHEN u.last_seen_at >= u.first_seen_at + interval '1 day' THEN u.id END) as retained
                FROM users u
                WHERE u.first_seen_at >= now() - interval '30 days'
            """)
            result = await self.db.execute(day1_stmt)
            row = result.one()
            day1 = (row.retained / row.total * 100) if row.total > 0 else None

            day7_stmt = text("""
                SELECT
                    COUNT(DISTINCT u.id) as total,
                    COUNT(DISTINCT CASE WHEN u.last_seen_at >= u.first_seen_at + interval '7 days' THEN u.id END) as retained
                FROM users u
                WHERE u.first_seen_at >= now() - interval '30 days'
            """)
            result = await self.db.execute(day7_stmt)
            row = result.one()
            day7 = (row.retained / row.total * 100) if row.total > 0 else None

            day30_stmt = text("""
                SELECT
                    COUNT(DISTINCT u.id) as total,
                    COUNT(DISTINCT CASE WHEN u.last_seen_at >= u.first_seen_at + interval '30 days' THEN u.id END) as retained
                FROM users u
                WHERE u.first_seen_at >= now() - interval '60 days'
            """)
            result = await self.db.execute(day30_stmt)
            row = result.one()
            day30 = (row.retained / row.total * 100) if row.total > 0 else None

            return {"day1": day1, "day7": day7, "day30": day30}
        except Exception:
            return {"day1": None, "day7": None, "day30": None}

    # ========== Export ==========

    async def export_data(
        self,
        export_type: str,
        from_date: Optional[date] = None,
        to_date: Optional[date] = None,
        limit: int = 10000,
    ) -> List[Dict[str, Any]]:
        """Export analytics data"""
        if not from_date:
            from_date = date.today() - timedelta(days=30)
        if not to_date:
            to_date = date.today()

        model_map = {
            "users": User,
            "sessions": Session,
            "tokens": TokenUsage,
            "features": FeatureEvent,
            "threats": ThreatLog,
        }

        model = model_map.get(export_type)
        if not model:
            return []

        stmt = select(model).where(
            and_(
                getattr(model, "created_at", getattr(model, "timestamp", getattr(model, "date", None))) >= from_date,
                getattr(model, "created_at", getattr(model, "timestamp", getattr(model, "date", None))) <= to_date + timedelta(days=1),
            )
        ).limit(limit)

        result = await self.db.execute(stmt)
        return [self._model_to_dict(row) for row in result.scalars().all()]

    def _model_to_dict(self, model) -> Dict[str, Any]:
        """Convert SQLAlchemy model to dict"""
        return {c.name: getattr(model, c.name) for c in model.__table__.columns}


# ========== Threat Logging Service ==========

class ThreatService:
    """Threat intelligence logging and management"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def log_threat(
        self,
        client_ip: str,
        user_agent: Optional[str] = None,
        headers: Optional[Dict[str, str]] = None,
        payload: Optional[Dict[str, Any]] = None,
        endpoint: Optional[str] = None,
        method: Optional[str] = None,
        threat_type: str = "unknown",
        severity: str = "medium",
        confidence: float = 0.5,
        geo_data: Optional[Dict[str, Any]] = None,
        metadata: Optional[Dict[str, Any]] = None,
    ) -> ThreatLog:
        """Log a threat event"""
        threat = ThreatLog(
            client_ip=client_ip,
            user_agent=user_agent,
            headers=headers or {},
            payload=payload,
            endpoint=endpoint,
            method=method,
            threat_type=threat_type,
            severity=severity,
            confidence=confidence,
            geo_country=geo_data.get("country") if geo_data else None,
            geo_city=geo_data.get("city") if geo_data else None,
            asn=geo_data.get("asn") if geo_data else None,
            isp=geo_data.get("isp") if geo_data else None,
            metadata=metadata or {},
        )
        self.db.add(threat)
        await self.db.commit()
        await self.db.refresh(threat)

        # Increment Redis threat counter for auto-block
        from datacenter.redis_client import increment_threat_count
        await increment_threat_count(client_ip)

        # Invalidate blocklist cache if blocked
        if threat.is_blocked:
            await invalidate_blocklist_cache()

        return threat

    async def get_threats(
        self,
        page: int = 1,
        limit: int = 50,
        severity: Optional[str] = None,
        threat_type: Optional[str] = None,
        from_date: Optional[date] = None,
        to_date: Optional[date] = None,
        ip: Optional[str] = None,
    ) -> tuple[int, List[ThreatLog]]:
        """Get paginated threat logs"""
        stmt = select(ThreatLog).order_by(ThreatLog.timestamp.desc())

        conditions = []
        if severity:
            conditions.append(ThreatLog.severity == severity)
        if threat_type:
            conditions.append(ThreatLog.threat_type == threat_type)
        if from_date:
            conditions.append(ThreatLog.timestamp >= from_date)
        if to_date:
            conditions.append(ThreatLog.timestamp <= to_date + timedelta(days=1))
        if ip:
            conditions.append(ThreatLog.client_ip == ip)

        if conditions:
            stmt = stmt.where(and_(*conditions))

        # Count total
        count_stmt = select(func.count()).select_from(stmt.subquery())
        total = (await self.db.execute(count_stmt)).scalar() or 0

        # Paginate
        stmt = stmt.offset((page - 1) * limit).limit(limit)
        result = await self.db.execute(stmt)
        threats = result.scalars().all()

        return total, list(threats)

    async def mark_threat_reviewed(
        self,
        threat_id: UUID,
        reviewed_by: UUID,
    ) -> Optional[ThreatLog]:
        """Mark threat as reviewed by admin"""
        stmt = select(ThreatLog).where(ThreatLog.id == threat_id)
        result = await self.db.execute(stmt)
        threat = result.scalar_one_or_none()

        if threat:
            threat.reviewed_by = reviewed_by
            threat.reviewed_at = datetime.utcnow()
            await self.db.commit()
            await self.db.refresh(threat)

        return threat


# ========== IP Block Service ==========

class IPBlockService:
    """IP blocklist management"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def block_ip(
        self,
        ip_cidr: str,
        block_type: str = "permanent",
        reason: str = "",
        threat_count: int = 0,
        created_by: Optional[UUID] = None,
        expires_at: Optional[datetime] = None,
    ) -> IPBlock:
        """Create IP block"""
        block = IPBlock(
            ip_cidr=ip_cidr,
            block_type=block_type,
            reason=reason,
            threat_count=threat_count,
            created_by=created_by,
            expires_at=expires_at,
            is_active=True,
        )
        self.db.add(block)
        await self.db.commit()
        await self.db.refresh(block)

        # Invalidate cache
        await invalidate_blocklist_cache()

        return block

    async def unblock_ip(self, block_id: UUID) -> bool:
        """Remove IP block"""
        stmt = select(IPBlock).where(IPBlock.id == block_id)
        result = await self.db.execute(stmt)
        block = result.scalar_one_or_none()

        if block:
            block.is_active = False
            await self.db.commit()
            await invalidate_blocklist_cache()
            return True
        return False

    async def get_blocks(
        self,
        page: int = 1,
        limit: int = 50,
        active_only: bool = True,
    ) -> tuple[int, List[IPBlock]]:
        """Get paginated IP blocks"""
        stmt = select(IPBlock).order_by(IPBlock.created_at.desc())

        if active_only:
            stmt = stmt.where(IPBlock.is_active == True)

        count_stmt = select(func.count()).select_from(stmt.subquery())
        total = (await self.db.execute(count_stmt)).scalar() or 0

        stmt = stmt.offset((page - 1) * limit).limit(limit)
        result = await self.db.execute(stmt)
        blocks = result.scalars().all()

        return total, list(blocks)

    async def check_ip_blocked(self, ip: str) -> Optional[IPBlock]:
        """Check if IP is blocked (uses cached blocklist)"""
        # Try cache first
        cached = await get_cached_blocklist()
        if cached and ip in cached:
            # Return a minimal block object
            return IPBlock(ip_cidr=ip, is_active=True)

        # Fallback to DB
        stmt = select(IPBlock).where(
            and_(
                IPBlock.is_active == True,
                IPBlock.ip_cidr.op(">>=")(ip),  # CIDR contains IP
            )
        ).order_by(IPBlock.created_at.desc()).limit(1)

        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def refresh_blocklist_cache(self) -> None:
        """Refresh Redis blocklist cache"""
        stmt = select(IPBlock.ip_cidr).where(IPBlock.is_active == True)
        result = await self.db.execute(stmt)
        cidrs = [str(row[0]) for row in result.all()]
        await cache_blocklist(cidrs)


# ========== Auto-Block Engine ==========

class AutoBlockEngine:
    """Automatic IP blocking based on rules"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_active_rules(self) -> List[Any]:
        """Get enabled auto-block rules"""
        from datacenter.models import AutoBlockRule
        stmt = select(AutoBlockRule).where(AutoBlockRule.is_enabled == True)
        result = await self.db.execute(stmt)
        return list(result.scalars().all())

    async def should_block(self, ip: str, threat_type: str, severity: str) -> Optional[Any]:
        """Check if IP should be auto-blocked"""
        from datacenter.redis_client import get_threat_count
        from datacenter.models import AutoBlockRule

        threat_count = await get_threat_count(ip)
        rules = await self.get_active_rules()

        for rule in rules:
            if rule.threat_type and rule.threat_type != threat_type:
                continue

            if rule.severity_threshold:
                severity_order = {"low": 0, "medium": 1, "high": 2, "critical": 3}
                if severity_order.get(severity, 0) < severity_order.get(rule.severity_threshold, 0):
                    continue

            if threat_count >= rule.min_threat_count:
                return rule

        return None

    async def execute_auto_block(
        self,
        ip: str,
        rule: Any,
        threat_type: str,
        severity: str,
    ) -> Any:
        """Execute auto-block based on rule"""
        from datacenter.admin.ip_blocks import IPBlockService

        block_service = IPBlockService(self.db)

        duration = rule.block_duration_minutes
        expires_at = None
        if duration:
            expires_at = datetime.utcnow() + timedelta(minutes=duration)

        block = await block_service.block_ip(
            ip_cidr=f"{ip}/32",
            block_type="temporary" if duration else "permanent",
            reason=f"Auto-block: {rule.name} ({threat_count} threats in {rule.window_minutes}min)",
            threat_count=await get_threat_count(ip),
            created_by=None,  # auto
            expires_at=expires_at,
        )

        return block


# ========== GeoIP Service ==========

class GeoIPService:
    """IP geolocation service"""

    def __init__(self):
        self.api_key = os.getenv("GEOIP_API_KEY")
        self.api_url = "https://ipapi.co/{ip}/json/"

    async def lookup(self, ip: str) -> Dict[str, Any]:
        """Lookup IP geolocation (with caching)"""
        # Check cache first
        cached = await get_cached_geoip(ip)
        if cached:
            return cached

        if not self.api_key:
            return {}

        try:
            import httpx
            async with httpx.AsyncClient(timeout=5.0) as client:
                url = self.api_url.format(ip=ip)
                response = await client.get(url, params={"key": self.api_key})
                if response.status_code == 200:
                    data = response.json()
                    result = {
                        "country": data.get("country_code"),
                        "city": data.get("city"),
                        "isp": data.get("org"),
                        "asn": data.get("asn"),
                    }
                    await cache_geoip(ip, result)
                    return result
        except Exception:
            pass

        return {}