"""Pydantic Schemas for Analytics API"""

from datetime import datetime, date
from typing import Optional, List, Dict, Any
from uuid import UUID
from pydantic import BaseModel, Field, field_validator


# ========== Install/Session Schemas ==========

class InstallRequest(BaseModel):
    device_id: str = Field(..., min_length=1, max_length=128)
    platform: str = Field(..., pattern="^(android|ios|web|desktop)$")
    app_version: Optional[str] = Field(None, max_length=32)
    os_version: Optional[str] = Field(None, max_length=32)
    event_type: str = Field(default="install", pattern="^(install|uninstall|open|update)$")


class InstallResponse(BaseModel):
    user_id: UUID
    is_new_user: bool
    session_token: str


class SessionStartRequest(BaseModel):
    session_token: str
    client_ip: Optional[str] = None
    user_agent: Optional[str] = None


class SessionStartResponse(BaseModel):
    session_id: UUID
    expires_in: int = 7200


class SessionEndRequest(BaseModel):
    session_token: str
    session_id: UUID
    message_count: int = Field(default=0, ge=0)
    voice_call_sec: int = Field(default=0, ge=0)
    video_call_sec: int = Field(default=0, ge=0)
    fer_detections: int = Field(default=0, ge=0)
    gifts_sent: int = Field(default=0, ge=0)
    mods_used: List[str] = Field(default_factory=list)


class SessionEndResponse(BaseModel):
    status: str = "recorded"


# ========== Feature Event Schemas ==========

class FeatureEventRequest(BaseModel):
    session_token: str
    event_type: str = Field(..., pattern="^(chat|voice_call|video_call|fer|gift|mod_change|profile_update)$")
    event_subtype: Optional[str] = Field(None, max_length=64)
    duration_ms: Optional[int] = Field(None, ge=0)
    success: bool = True
    error_code: Optional[str] = Field(None, max_length=64)
    metadata: Dict[str, Any] = Field(default_factory=dict)


class FeatureEventResponse(BaseModel):
    status: str = "recorded"


# ========== Token Usage Schemas ==========

class TokenUsageRequest(BaseModel):
    session_token: str
    provider: str = Field(..., pattern="^(groq|openrouter|nvidia|opencode_zen|pollinations)$")
    model: str = Field(..., min_length=1, max_length=128)
    prompt_tokens: int = Field(default=0, ge=0)
    completion_tokens: int = Field(default=0, ge=0)
    request_count: int = Field(default=1, ge=1)
    error_count: int = Field(default=0, ge=0)


class TokenUsageResponse(BaseModel):
    status: str = "recorded"


# ========== Dashboard Schemas ==========

class DAUPoint(BaseModel):
    date: date
    count: int


class SessionsSummary(BaseModel):
    total: int
    avg_duration_sec: Optional[float] = None
    avg_messages: Optional[float] = None


class RetentionSummary(BaseModel):
    day1: Optional[float] = None
    day7: Optional[float] = None
    day30: Optional[float] = None


class TokensByProvider(BaseModel):
    groq: int = 0
    openrouter: int = 0
    nvidia: int = 0
    opencode_zen: int = 0
    pollinations: int = 0


class FeatureUsageSummary(BaseModel):
    chat: int = 0
    voice_call: int = 0
    video_call: int = 0
    fer: int = 0
    gift: int = 0


class ChurnIndicators(BaseModel):
    inactive_7d: int = 0
    inactive_30d: int = 0


class DashboardSummary(BaseModel):
    dau: List[DAUPoint] = []
    mau: int = 0
    total_users: int = 0
    new_installs: int = 0
    uninstalls: int = 0
    sessions: SessionsSummary = SessionsSummary(total=0)
    retention: RetentionSummary = RetentionSummary()
    tokens_by_provider: TokensByProvider = TokensByProvider()
    feature_usage: FeatureUsageSummary = FeatureUsageSummary()
    churn_indicators: ChurnIndicators = ChurnIndicators()


# ========== Export Schemas ==========

class ExportRequest(BaseModel):
    type: str = Field(..., pattern="^(users|sessions|tokens|features|threats)$")
    from_date: Optional[date] = None
    to_date: Optional[date] = None
    format: str = Field(default="json", pattern="^(json|csv)$")


# ========== Threat Schemas ==========

class ThreatLogResponse(BaseModel):
    id: UUID
    timestamp: datetime
    client_ip: str
    threat_type: str
    severity: str
    confidence: float
    geo_country: Optional[str] = None
    geo_city: Optional[str] = None
    asn: Optional[int] = None
    isp: Optional[str] = None
    endpoint: Optional[str] = None
    is_blocked: bool
    blocked_at: Optional[datetime] = None


class ThreatListResponse(BaseModel):
    total: int
    page: int
    limit: int
    threats: List[ThreatLogResponse]


# ========== IP Block Schemas ==========

class IPBlockCreate(BaseModel):
    ip_cidr: str = Field(..., description="CIDR notation, e.g., 1.2.3.4/32 or 1.2.3.0/24")
    block_type: str = Field(default="permanent", pattern="^(permanent|temporary)$")
    reason: str = Field(..., min_length=1)
    duration_minutes: Optional[int] = Field(None, ge=1, description="Required for temporary blocks")


class IPBlockResponse(BaseModel):
    id: UUID
    ip_cidr: str
    block_type: str
    reason: str
    threat_count: int
    created_by: Optional[UUID] = None
    created_at: datetime
    expires_at: Optional[datetime] = None
    is_active: bool


class IPBlockListResponse(BaseModel):
    total: int
    page: int
    limit: int
    blocks: List[IPBlockResponse]


# ========== Admin Auth Schemas ==========

class AdminLoginRequest(BaseModel):
    email: str
    password: str
    totp: Optional[str] = Field(None, pattern="^\\d{6}$")


class AdminLoginResponse(BaseModel):
    access_token: str
    refresh_token: str
    expires_in: int


class AdminUserResponse(BaseModel):
    id: UUID
    email: str
    name: Optional[str] = None
    role: str
    is_active: bool
    last_login_at: Optional[datetime] = None
    created_at: datetime


# ========== Health Schemas ==========

class HealthResponse(BaseModel):
    status: str
    version: str
    uptime: str
    database: str
    redis: str
    providers: Dict[str, bool]


# ========== Internal Schemas (for middleware) ==========

class ThreatEventInternal(BaseModel):
    client_ip: str
    user_agent: Optional[str] = None
    headers: Dict[str, str] = Field(default_factory=dict)
    payload: Optional[Dict[str, Any]] = None
    endpoint: str
    method: str
    threat_type: str
    severity: str = "medium"
    confidence: float = 0.5
    metadata: Dict[str, Any] = Field(default_factory=dict)


class AnalyticsEventInternal(BaseModel):
    user_id: Optional[UUID] = None
    session_id: Optional[UUID] = None
    event_type: str
    event_subtype: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    duration_ms: Optional[int] = None
    success: bool = True
    error_code: Optional[str] = None
    metadata: Dict[str, Any] = Field(default_factory=dict)