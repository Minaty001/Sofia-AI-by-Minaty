"""IP Block Management"""

from datetime import datetime, timedelta
from typing import List, Optional, Tuple
from uuid import UUID
from ipaddress import ip_network, ip_address

from sqlalchemy import select, func, and_, text
from sqlalchemy.ext.asyncio import AsyncSession

from datacenter.models import IPBlock, AutoBlockRule
from datacenter.redis_client import invalidate_blocklist_cache, cache_blocklist


class IPBlockService:
    """IP blocklist management service"""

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
        # Validate CIDR
        try:
            network = ip_network(ip_cidr, strict=False)
            normalized_cidr = str(network)
        except ValueError:
            raise ValueError(f"Invalid CIDR: {ip_cidr}")

        # Validate block_type
        if block_type not in ("permanent", "temporary"):
            raise ValueError("block_type must be 'permanent' or 'temporary'")

        # For temporary blocks, expires_at is required
        if block_type == "temporary" and not expires_at:
            raise ValueError("expires_at required for temporary blocks")

        # Check for overlapping blocks
        existing = await self._find_overlapping(normalized_cidr)
        if existing:
            raise ValueError(f"Overlaps with existing block: {existing.ip_cidr}")

        block = IPBlock(
            ip_cidr=normalized_cidr,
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
        """Remove IP block (soft delete)"""
        stmt = select(IPBlock).where(IPBlock.id == block_id)
        result = await self.db.execute(stmt)
        block = result.scalar_one_or_none()

        if block:
            block.is_active = False
            await self.db.commit()
            await invalidate_blocklist_cache()
            return True
        return False

    async def hard_delete_block(self, block_id: UUID) -> bool:
        """Permanently delete IP block"""
        stmt = select(IPBlock).where(IPBlock.id == block_id)
        result = await self.db.execute(stmt)
        block = result.scalar_one_or_none()

        if block:
            await self.db.delete(block)
            await self.db.commit()
            await invalidate_blocklist_cache()
            return True
        return False

    async def get_blocks(
        self,
        page: int = 1,
        limit: int = 50,
        active_only: bool = True,
        search: Optional[str] = None,
    ) -> Tuple[int, List[IPBlock]]:
        """Get paginated IP blocks"""
        stmt = select(IPBlock).order_by(IPBlock.created_at.desc())

        if active_only:
            stmt = stmt.where(IPBlock.is_active == True)

        if search:
            stmt = stmt.where(
                IPBlock.ip_cidr.ilike(f"%{search}%") |
                IPBlock.reason.ilike(f"%{search}%")
            )

        # Count total
        count_stmt = select(func.count()).select_from(stmt.subquery())
        total = (await self.db.execute(count_stmt)).scalar() or 0

        # Paginate
        stmt = stmt.offset((page - 1) * limit).limit(limit)
        result = await self.db.execute(stmt)
        blocks = result.scalars().all()

        return total, list(blocks)

    async def get_block(self, block_id: UUID) -> Optional[IPBlock]:
        """Get single block by ID"""
        stmt = select(IPBlock).where(IPBlock.id == block_id)
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def check_ip_blocked(self, ip: str) -> Optional[IPBlock]:
        """Check if IP is blocked (uses CIDR matching)"""
        try:
            ip_addr = ip_address(ip)
        except ValueError:
            return None

        stmt = select(IPBlock).where(
            and_(
                IPBlock.is_active == True,
                # CIDR contains IP
                func.text(f"'{ip}'::inet <<= ip_cidr"),
            )
        ).order_by(IPBlock.created_at.desc()).limit(1)

        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def _find_overlapping(self, cidr: str) -> Optional[IPBlock]:
        """Find existing blocks that overlap with CIDR"""
        stmt = select(IPBlock).where(
            and_(
                IPBlock.is_active == True,
                # Check for overlap: new contains existing OR existing contains new
                func.text(f"ip_cidr <<= '{cidr}'::cidr OR '{cidr}'::cidr <<= ip_cidr"),
            )
        ).limit(1)

        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def refresh_cache(self) -> None:
        """Refresh Redis blocklist cache"""
        stmt = select(IPBlock.ip_cidr).where(IPBlock.is_active == True)
        result = await self.db.execute(stmt)
        cidrs = [str(row[0]) for row in result.all()]
        await cache_blocklist(cidrs)

    async def cleanup_expired(self) -> int:
        """Clean up expired temporary blocks"""
        stmt = select(IPBlock).where(
            and_(
                IPBlock.is_active == True,
                IPBlock.block_type == "temporary",
                IPBlock.expires_at < datetime.utcnow(),
            )
        )
        result = await self.db.execute(stmt)
        expired = result.scalars().all()

        count = 0
        for block in expired:
            block.is_active = False
            count += 1

        if count > 0:
            await self.db.commit()
            await invalidate_blocklist_cache()

        return count


class AutoBlockRuleService:
    """Auto-block rule management"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_rule(
        self,
        name: str,
        description: Optional[str],
        threat_type: Optional[str],
        min_threat_count: int,
        window_minutes: int,
        block_duration_minutes: Optional[int] = None,
        severity_threshold: Optional[str] = None,
    ) -> AutoBlockRule:
        """Create auto-block rule"""
        rule = AutoBlockRule(
            name=name,
            description=description,
            threat_type=threat_type,
            min_threat_count=min_threat_count,
            window_minutes=window_minutes,
            block_duration_minutes=block_duration_minutes,
            severity_threshold=severity_threshold,
        )
        self.db.add(rule)
        await self.db.commit()
        await self.db.refresh(rule)
        return rule

    async def update_rule(self, rule_id: UUID, **kwargs) -> Optional[AutoBlockRule]:
        """Update auto-block rule"""
        stmt = select(AutoBlockRule).where(AutoBlockRule.id == rule_id)
        result = await self.db.execute(stmt)
        rule = result.scalar_one_or_none()

        if not rule:
            return None

        for key, value in kwargs.items():
            if hasattr(rule, key) and value is not None:
                setattr(rule, key, value)

        rule.updated_at = datetime.utcnow()
        await self.db.commit()
        await self.db.refresh(rule)
        return rule

    async def delete_rule(self, rule_id: UUID) -> bool:
        """Delete auto-block rule"""
        stmt = select(AutoBlockRule).where(AutoBlockRule.id == rule_id)
        result = await self.db.execute(stmt)
        rule = result.scalar_one_or_none()

        if rule:
            await self.db.delete(rule)
            await self.db.commit()
            return True
        return False

    async def get_rules(
        self,
        page: int = 1,
        limit: int = 50,
        enabled_only: bool = False,
    ) -> Tuple[int, List[AutoBlockRule]]:
        """Get paginated auto-block rules"""
        stmt = select(AutoBlockRule).order_by(AutoBlockRule.created_at.desc())

        if enabled_only:
            stmt = stmt.where(AutoBlockRule.is_enabled == True)

        count_stmt = select(func.count()).select_from(stmt.subquery())
        total = (await self.db.execute(count_stmt)).scalar() or 0

        stmt = stmt.offset((page - 1) * limit).limit(limit)
        result = await self.db.execute(stmt)
        rules = result.scalars().all()

        return total, list(rules)

    async def get_enabled_rules(self) -> List[AutoBlockRule]:
        """Get all enabled rules for auto-block engine"""
        stmt = select(AutoBlockRule).where(AutoBlockRule.is_enabled == True)
        result = await self.db.execute(stmt)
        return list(result.scalars().all())