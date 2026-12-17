"""Analytics API Router - FastAPI Endpoints"""

from datetime import date, datetime
from typing import Optional, List, Dict, Any
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response, status
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession

from datacenter.database import get_db
from datacenter.analytics.schemas import (
    InstallRequest, InstallResponse,
    SessionStartRequest, SessionStartResponse,
    SessionEndRequest, SessionEndResponse,
    FeatureEventRequest, FeatureEventResponse,
    TokenUsageRequest, TokenUsageResponse,
    DashboardSummary, ExportRequest,
    ThreatListResponse, ThreatLogResponse,
    IPBlockListResponse, IPBlockResponse,
)
from datacenter.analytics.service import AnalyticsService, ThreatService, IPBlockService
from datacenter.redis_client import get_redis
from datacenter.middleware.auth_middleware import get_api_key, verify_admin_token


router = APIRouter(prefix="/api/v1/analytics", tags=["analytics"])


# ========== Install & Session Endpoints ==========

@router.post("/install", response_model=InstallResponse, status_code=status.HTTP_201_CREATED)
async def register_install(
    request: InstallRequest,
    http_request: Request,
    db: AsyncSession = Depends(get_db),
):
    """Register app install / open event"""
    service = AnalyticsService(db)

    # Get client IP
    client_ip = http_request.client.host if http_request.client else None
    forwarded = http_request.headers.get("x-forwarded-for")
    if forwarded:
        client_ip = forwarded.split(",")[0].strip()

    # Get geo data (async, don't block)
    geo_data = {"country": None, "city": None}
    # In production, call GeoIP service here

    user, is_new = await service.register_install(
        device_id=request.device_id,
        platform=request.platform,
        app_version=request.app_version,
        os_version=request.os_version,
        event_type=request.event_type,
        client_ip=client_ip,
        country=geo_data.get("country"),
    )

    # Generate session token
    session_token = secrets.token_urlsafe(32)

    return InstallResponse(
        user_id=user.id,
        is_new_user=is_new,
        session_token=session_token,
    )


@router.post("/session/start", response_model=SessionStartResponse)
async def start_session(
    request: SessionStartRequest,
    http_request: Request,
    db: AsyncSession = Depends(get_db),
):
    """Start a new session"""
    service = AnalyticsService(db)

    # Validate session token (simplified - in production use JWT or lookup)
    # For now, extract user_id from token or header
    user_id = http_request.headers.get("x-user-id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid session token")

    try:
        user_uuid = UUID(user_id)
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid user ID")

    client_ip = request.client_ip or (http_request.client.host if http_request.client else None)
    forwarded = http_request.headers.get("x-forwarded-for")
    if forwarded:
        client_ip = forwarded.split(",")[0].strip()

    geo_data = {"country": None, "city": None, "isp": None, "asn": None}

    session = await service.start_session(
        user_id=user_uuid,
        client_ip=client_ip,
        user_agent=request.user_agent or http_request.headers.get("user-agent"),
        geo_data=geo_data,
    )

    return SessionStartResponse(
        session_id=session.id,
        expires_in=7200,
    )


@router.post("/session/end", response_model=SessionEndResponse)
async def end_session(
    request: SessionEndRequest,
    db: AsyncSession = Depends(get_db),
):
    """End session with metrics"""
    service = AnalyticsService(db)

    session = await service.end_session(
        session_id=request.session_id,
        message_count=request.message_count,
        voice_call_sec=request.voice_call_sec,
        video_call_sec=request.video_call_sec,
        fer_detections=request.fer_detections,
        gifts_sent=request.gifts_sent,
        mods_used=request.mods_used,
    )

    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    return SessionEndResponse()


# ========== Feature Events ==========

@router.post("/feature", response_model=FeatureEventResponse)
async def log_feature_event(
    request: FeatureEventRequest,
    db: AsyncSession = Depends(get_db),
):
    """Log feature usage event"""
    service = AnalyticsService(db)

    # Validate session token (simplified)
    user_id = UUID("00000000-0000-0000-0000-000000000000")  # Extract from token in production

    await service.log_feature_event(
        user_id=user_id,
        session_id=None,
        event_type=request.event_type,
        event_subtype=request.event_subtype,
        duration_ms=request.duration_ms,
        success=request.success,
        error_code=request.error_code,
        metadata=request.metadata,
    )

    return FeatureEventResponse()


# ========== Token Usage ==========

@router.post("/tokens", response_model=TokenUsageResponse)
async def log_token_usage(
    request: TokenUsageRequest,
    db: AsyncSession = Depends(get_db),
):
    """Log token usage by provider/model"""
    service = AnalyticsService(db)

    # Validate session token (simplified)
    user_id = UUID("00000000-0000-0000-0000-000000000000")  # Extract from token in production

    await service.log_token_usage(
        user_id=user_id,
        provider=request.provider,
        model=request.model,
        prompt_tokens=request.prompt_tokens,
        completion_tokens=request.completion_tokens,
        request_count=request.request_count,
        error_count=request.error_count,
    )

    return TokenUsageResponse()


# ========== Dashboard ==========

@router.get("/dashboard/summary", response_model=DashboardSummary)
async def get_dashboard_summary(
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    group_by: str = Query("day", pattern="^(day|week|month)$"),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """Get analytics dashboard summary (admin only)"""
    service = AnalyticsService(db)

    summary = await service.get_dashboard_summary(
        from_date=from_date,
        to_date=to_date,
        group_by=group_by,
    )

    return DashboardSummary(**summary)


# ========== Export ==========

@router.get("/export")
async def export_data(
    type: str = Query(..., pattern="^(users|sessions|tokens|features|threats)$"),
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    format: str = Query("json", pattern="^(json|csv)$"),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """Export analytics data (admin only)"""
    service = AnalyticsService(db)

    data = await service.export_data(
        export_type=type,
        from_date=from_date,
        to_date=to_date,
    )

    if format == "csv":
        import csv
        import io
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


# ========== Threat Endpoints (Admin) ==========

threat_router = APIRouter(prefix="/api/v1/admin", tags=["admin"])


@threat_router.get("/threats", response_model=ThreatListResponse)
async def list_threats(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200),
    severity: Optional[str] = Query(None, pattern="^(low|medium|high|critical)$"),
    threat_type: Optional[str] = Query(None),
    from_date: Optional[date] = Query(None),
    to_date: Optional[date] = Query(None),
    ip: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """List threat logs with filters (admin only)"""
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


@threat_router.post("/threats/{threat_id}/review")
async def review_threat(
    threat_id: UUID,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """Mark threat as reviewed (admin only)"""
    threat_service = ThreatService(db)

    threat = await threat_service.mark_threat_reviewed(
        threat_id=threat_id,
        reviewed_by=UUID(admin["sub"]),
    )

    if not threat:
        raise HTTPException(status_code=404, detail="Threat not found")

    return {"status": "reviewed", "threat_id": str(threat_id)}


# ========== IP Block Endpoints (Admin) ==========

@threat_router.get("/ip-blocks", response_model=IPBlockListResponse)
async def list_ip_blocks(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200),
    active_only: bool = Query(True),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """List IP blocks (admin only)"""
    block_service = IPBlockService(db)

    total, blocks = await block_service.get_blocks(
        page=page,
        limit=limit,
        active_only=active_only,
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


from datacenter.analytics.schemas import IPBlockCreate


@threat_router.post("/ip-blocks", response_model=IPBlockResponse, status_code=status.HTTP_201_CREATED)
async def create_ip_block(
    request: IPBlockCreate,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """Create IP block (admin only)"""
    block_service = IPBlockService(db)

    expires_at = None
    if request.block_type == "temporary":
        if not request.duration_minutes:
            raise HTTPException(status_code=400, detail="duration_minutes required for temporary blocks")
        expires_at = datetime.utcnow() + timedelta(minutes=request.duration_minutes)

    block = await block_service.block_ip(
        ip_cidr=request.ip_cidr,
        block_type=request.block_type,
        reason=request.reason,
        created_by=UUID(admin["sub"]),
        expires_at=expires_at,
    )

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


@threat_router.delete("/ip-blocks/{block_id}")
async def delete_ip_block(
    block_id: UUID,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(verify_admin_token),
):
    """Remove IP block (admin only)"""
    block_service = IPBlockService(db)

    success = await block_service.unblock_ip(block_id)
    if not success:
        raise HTTPException(status_code=404, detail="Block not found")

    return {"status": "unblocked"}


# Include threat/admin router
router.include_router(threat_router)


import secrets  # noqa: E402
from datetime import timedelta  # noqa: E402