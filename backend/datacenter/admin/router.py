"""Admin API Router"""

from datetime import date, datetime, timedelta
from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import BaseModel, EmailStr

from datacenter.database import get_db
from datacenter.admin.auth import (
    authenticate_admin, create_admin_tokens,
    validate_admin_token, revoke_admin_token,
    get_totp_uri, verify_totp,
)
from datacenter.admin.ip_blocks import IPBlockService, AutoBlockRuleService
from datacenter.admin.auto_block import AutoBlockEngine
from datacenter.analytics.service import ThreatService, AnalyticsService
from datacenter.analytics.schemas import (
    ThreatLogResponse, ThreatListResponse,
    IPBlockResponse, IPBlockListResponse, IPBlockCreate,
    AdminLoginRequest, AdminLoginResponse, AdminUserResponse,
    DashboardSummary,
)
from datacenter.models import AutoBlockRule


router = APIRouter(prefix="/api/v1/admin", tags=["admin"])


# ========== Auth Dependencies ==========

async def get_current_admin(
    request: Request,
    db=Depends(get_db),
) -> dict:
    """Get current admin from JWT token"""
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")

    token = auth_header[7:]
    payload = await validate_admin_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    return payload


# ========== Auth Endpoints ==========

@router.post("/auth/login", response_model=AdminLoginResponse)
async def admin_login(
    request: AdminLoginRequest,
    db=Depends(get_db),
):
    """Admin login with email, password, and optional TOTP"""
    admin = await authenticate_admin(request.email, request.password, request.totp)
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    tokens = await create_admin_tokens(admin)
    return AdminLoginResponse(
        access_token=tokens["access_token"],
        refresh_token=tokens["refresh_token"],
        expires_in=480 * 60,  # 8 hours in seconds
    )


@router.post("/auth/refresh")
async def refresh_token(
    request: Request,
):
    """Refresh access token using refresh token"""
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing refresh token")

    refresh_token = auth_header[7:]
    from datacenter.admin.auth import refresh_access_token
    new_access = refresh_access_token(refresh_token)
    if not new_access:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    return {"access_token": new_access, "token_type": "bearer"}


@router.post("/auth/logout")
async def admin_logout(
    request: Request,
):
    """Admin logout - revoke access token"""
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        await revoke_admin_token(auth_header[7:])
    return {"status": "logged_out"}


@router.get("/auth/me", response_model=AdminUserResponse)
async def get_current_admin_info(
    admin: dict = Depends(get_current_admin),
    db=Depends(get_db),
):
    """Get current admin info"""
    from datacenter.admin.auth import get_admin_by_id
    admin_user = await get_admin_by_id(UUID(admin["sub"]))
    if not admin_user:
        raise HTTPException(status_code=404, detail="Admin not found")

    return AdminUserResponse(
        id=admin_user.id,
        email=admin_user.email,
        name=admin_user.name,
        role=admin_user.role,
        is_active=admin_user.is_active,
        last_login_at=admin_user.last_login_at,
        created_at=admin_user.created_at,
    )


@router.post("/auth/totp/setup")
async def setup_totp(
    admin: dict = Depends(get_current_admin),
    db=Depends(get_db),
):
    """Setup TOTP for admin (returns QR code URI)"""
    from datacenter.admin.auth import generate_totp_secret
    from sqlalchemy import select
    from datacenter.models import AdminUser

    stmt = select(AdminUser).where(AdminUser.id == UUID(admin["sub"]))
    result = await db.execute(stmt)
    admin_user = result.scalar_one_or_none()

    if not admin_user:
        raise HTTPException(status_code=404, detail="Admin not found")

    if admin_user.totp_secret:
        raise HTTPException(status_code=400, detail="TOTP already configured")

    secret = generate_totp_secret()
    admin_user.totp_secret = secret
    await db.commit()

    uri = get_totp_uri(admin_user.email, secret)
    return {"secret": secret, "uri": uri}


@router.post("/auth/totp/verify")
async def verify_totp_setup(
    token: str,
    admin: dict = Depends(get_current_admin),
    db=Depends(get_db),
):
    """Verify TOTP setup"""
    from sqlalchemy import select
    from datacenter.models import AdminUser

    stmt = select(AdminUser).where(AdminUser.id == UUID(admin["sub"]))
    result = await db.execute(stmt)
    admin_user = result.scalar_one_or_none()

    if not admin_user or not admin_user.totp_secret:
        raise HTTPException(status_code=400, detail="TOTP not configured")

    if not verify_totp(admin_user.totp_secret, token):
        raise HTTPException(status_code=400, detail="Invalid TOTP token")

    return {"status": "verified"}


# ========== Threat Endpoints ==========

@router.get("/threats", response_model=ThreatListResponse)
async def list_threats(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200),
    severity: Optional[str] = Query(None, pattern="^(low|medium|high|critical)$"),
    threat_type: Optional[str] = Query(None),
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    ip: Optional[str] = Query(None),
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """List threat logs with filters"""
    threat_service = ThreatService(db)

    total, threats = await threat_service.get_threats(
        page=page,
        limit=limit,
        severity=severity,
        threat_type=threat_type,
        from_date=from_date,
        to_date=to_date,
        ip=ip,
    )

    threat_responses = [
        ThreatLogResponse(
            id=t.id,
            timestamp=t.timestamp,
            client_ip=str(t.client_ip),
            threat_type=t.threat_type,
            severity=t.severity,
            confidence=t.confidence,
            geo_country=t.geo_country,
            geo_city=t.geo_city,
            asn=t.asn,
            isp=t.isp,
            endpoint=t.endpoint,
            is_blocked=t.is_blocked,
            blocked_at=t.blocked_at,
        )
        for t in threats
    ]

    return ThreatListResponse(
        total=total,
        page=page,
        limit=limit,
        threats=threat_responses,
    )


@router.post("/threats/{threat_id}/review")
async def review_threat(
    threat_id: UUID,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Mark threat as reviewed"""
    threat_service = ThreatService(db)

    threat = await threat_service.mark_threat_reviewed(
        threat_id=threat_id,
        reviewed_by=UUID(admin["sub"]),
    )

    if not threat:
        raise HTTPException(status_code=404, detail="Threat not found")

    return {"status": "reviewed", "threat_id": str(threat_id)}


@router.get("/threats/stats")
async def threat_stats(
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get threat statistics"""
    from sqlalchemy import select, func, and_
    from datacenter.models import ThreatLog

    if not from_date:
        from_date = date.today() - timedelta(days=7)
    if not to_date:
        to_date = date.today()

    stmt = select(
        ThreatLog.threat_type,
        ThreatLog.severity,
        func.count(ThreatLog.id),
    ).where(
        and_(
            ThreatLog.timestamp >= from_date,
            ThreatLog.timestamp <= to_date + timedelta(days=1),
        )
    ).group_by(ThreatLog.threat_type, ThreatLog.severity)

    result = await db.execute(stmt)
    stats = {}
    for row in result.all():
        if row[0] not in stats:
            stats[row[0]] = {}
        stats[row[0]][row[1]] = row[2]

    return {"by_type_and_severity": stats, "period": {"from": from_date, "to": to_date}}


# ========== IP Block Endpoints ==========

@router.get("/ip-blocks", response_model=IPBlockListResponse)
async def list_ip_blocks(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200),
    active_only: bool = Query(True),
    search: Optional[str] = Query(None),
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """List IP blocks"""
    block_service = IPBlockService(db)

    total, blocks = await block_service.get_blocks(
        page=page,
        limit=limit,
        active_only=active_only,
        search=search,
    )

    block_responses = [
        IPBlockResponse(
            id=b.id,
            ip_cidr=str(b.ip_cidr),
            block_type=b.block_type,
            reason=b.reason,
            threat_count=b.threat_count,
            created_by=b.created_by,
            created_at=b.created_at,
            expires_at=b.expires_at,
            is_active=b.is_active,
        )
        for b in blocks
    ]

    return IPBlockListResponse(
        total=total,
        page=page,
        limit=limit,
        blocks=block_responses,
    )


@router.post("/ip-blocks", response_model=IPBlockResponse, status_code=status.HTTP_201_CREATED)
async def create_ip_block(
    request: IPBlockCreate,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Create IP block"""
    block_service = IPBlockService(db)

    expires_at = None
    if request.block_type == "temporary":
        if not request.duration_minutes:
            raise HTTPException(status_code=400, detail="duration_minutes required for temporary blocks")
        expires_at = datetime.utcnow() + timedelta(minutes=request.duration_minutes)

    try:
        block = await block_service.block_ip(
            ip_cidr=request.ip_cidr,
            block_type=request.block_type,
            reason=request.reason,
            created_by=UUID(admin["sub"]),
            expires_at=expires_at,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    return IPBlockResponse(
        id=block.id,
        ip_cidr=str(block.ip_cidr),
        block_type=block.block_type,
        reason=block.reason,
        threat_count=block.threat_count,
        created_by=block.created_by,
        created_at=block.created_at,
        expires_at=block.expires_at,
        is_active=block.is_active,
    )


@router.delete("/ip-blocks/{block_id}")
async def delete_ip_block(
    block_id: UUID,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Remove IP block"""
    block_service = IPBlockService(db)

    success = await block_service.unblock_ip(block_id)
    if not success:
        raise HTTPException(status_code=404, detail="Block not found")

    return {"status": "unblocked"}


@router.post("/ip-blocks/check")
async def check_ip_blocked(
    ip: str,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Check if IP is blocked"""
    block_service = IPBlockService(db)
    block = await block_service.check_ip_blocked(ip)

    if block:
        return {
            "blocked": True,
            "block": IPBlockResponse(
                id=block.id,
                ip_cidr=str(block.ip_cidr),
                block_type=block.block_type,
                reason=block.reason,
                threat_count=block.threat_count,
                created_by=block.created_by,
                created_at=block.created_at,
                expires_at=block.expires_at,
                is_active=block.is_active,
            ),
        }
    return {"blocked": False}


# ========== Auto-Block Rule Endpoints ==========

class AutoBlockRuleCreate(BaseModel):
    name: str
    description: Optional[str] = None
    threat_type: Optional[str] = None
    min_threat_count: int
    window_minutes: int
    block_duration_minutes: Optional[int] = None
    severity_threshold: Optional[str] = None


class AutoBlockRuleUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    threat_type: Optional[str] = None
    min_threat_count: Optional[int] = None
    window_minutes: Optional[int] = None
    block_duration_minutes: Optional[int] = None
    severity_threshold: Optional[str] = None
    is_enabled: Optional[bool] = None


class AutoBlockRuleResponse(BaseModel):
    id: UUID
    name: str
    description: Optional[str]
    threat_type: Optional[str]
    min_threat_count: int
    window_minutes: int
    block_duration_minutes: Optional[int]
    severity_threshold: Optional[str]
    is_enabled: bool
    created_at: datetime
    updated_at: datetime


@router.get("/auto-block-rules")
async def list_auto_block_rules(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200),
    enabled_only: bool = Query(False),
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """List auto-block rules"""
    rule_service = AutoBlockRuleService(db)

    total, rules = await rule_service.get_rules(
        page=page,
        limit=limit,
        enabled_only=enabled_only,
    )

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "rules": [
            AutoBlockRuleResponse(
                id=r.id,
                name=r.name,
                description=r.description,
                threat_type=r.threat_type,
                min_threat_count=r.min_threat_count,
                window_minutes=r.window_minutes,
                block_duration_minutes=r.block_duration_minutes,
                severity_threshold=r.severity_threshold,
                is_enabled=r.is_enabled,
                created_at=r.created_at,
                updated_at=r.updated_at,
            )
            for r in rules
        ],
    }


@router.post("/auto-block-rules", response_model=AutoBlockRuleResponse, status_code=status.HTTP_201_CREATED)
async def create_auto_block_rule(
    request: AutoBlockRuleCreate,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Create auto-block rule"""
    rule_service = AutoBlockRuleService(db)

    rule = await rule_service.create_rule(
        name=request.name,
        description=request.description,
        threat_type=request.threat_type,
        min_threat_count=request.min_threat_count,
        window_minutes=request.window_minutes,
        block_duration_minutes=request.block_duration_minutes,
        severity_threshold=request.severity_threshold,
    )

    return AutoBlockRuleResponse(
        id=rule.id,
        name=rule.name,
        description=rule.description,
        threat_type=rule.threat_type,
        min_threat_count=rule.min_threat_count,
        window_minutes=rule.window_minutes,
        block_duration_minutes=rule.block_duration_minutes,
        severity_threshold=rule.severity_threshold,
        is_enabled=rule.is_enabled,
        created_at=rule.created_at,
        updated_at=rule.updated_at,
    )


@router.patch("/auto-block-rules/{rule_id}", response_model=AutoBlockRuleResponse)
async def update_auto_block_rule(
    rule_id: UUID,
    request: AutoBlockRuleUpdate,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Update auto-block rule"""
    rule_service = AutoBlockRuleService(db)

    rule = await rule_service.update_rule(rule_id, **request.model_dump(exclude_unset=True))
    if not rule:
        raise HTTPException(status_code=404, detail="Rule not found")

    return AutoBlockRuleResponse(
        id=rule.id,
        name=rule.name,
        description=rule.description,
        threat_type=rule.threat_type,
        min_threat_count=rule.min_threat_count,
        window_minutes=rule.window_minutes,
        block_duration_minutes=rule.block_duration_minutes,
        severity_threshold=rule.severity_threshold,
        is_enabled=rule.is_enabled,
        created_at=rule.created_at,
        updated_at=rule.updated_at,
    )


@router.delete("/auto-block-rules/{rule_id}")
async def delete_auto_block_rule(
    rule_id: UUID,
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Delete auto-block rule"""
    rule_service = AutoBlockRuleService(db)

    success = await rule_service.delete_rule(rule_id)
    if not success:
        raise HTTPException(status_code=404, detail="Rule not found")

    return {"status": "deleted"}


# ========== Analytics Dashboard ==========

@router.get("/analytics/summary", response_model=DashboardSummary)
async def admin_analytics_summary(
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    group_by: str = Query("day", pattern="^(day|week|month)$"),
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get analytics dashboard summary"""
    service = AnalyticsService(db)

    summary = await service.get_dashboard_summary(
        from_date=from_date,
        to_date=to_date,
        group_by=group_by,
    )

    return DashboardSummary(**summary)


@router.get("/analytics/export")
async def admin_export_data(
    type: str = Query(..., pattern="^(users|sessions|tokens|features|threats)$"),
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    format: str = Query("json", pattern="^(json|csv)$"),
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Export analytics data"""
    service = AnalyticsService(db)

    data = await service.export_data(
        export_type=type,
        from_date=from_date,
        to_date=to_date,
    )

    if format == "csv":
        import csv, io
        from fastapi.responses import StreamingResponse
        output = io.StringIO()
        if data:
            writer = csv.DictWriter(output, fieldnames=data[0].keys())
            writer.writeheader()
            writer.writerows(data)
        output.seek(0)
        return StreamingResponse(
            io.BytesIO(output.getvalue().encode()),
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename={type}_{date.today()}.csv"},
        )

    return data


# ========== Auto-Block Engine Stats ==========

@router.get("/auto-block/stats")
async def auto_block_stats(
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get auto-block engine statistics"""
    engine = AutoBlockEngine(db)
    return await engine.get_stats()


@router.post("/auto-block/cleanup")
async def cleanup_expired_blocks(
    db=Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Clean up expired temporary blocks"""
    block_service = IPBlockService(db)
    count = await block_service.cleanup_expired()
    return {"cleaned": count}