"""SQLAlchemy Models for Datacenter Analytics & Security System"""

from datetime import datetime, date
from typing import Optional, List
from uuid import uuid4

from sqlalchemy import (
    String, Text, Integer, BigInteger, Boolean, DateTime, Date,
    ForeignKey, Index, UniqueConstraint, JSON, ARRAY, Enum as SQLEnum,
    func, text
)
from sqlalchemy.dialects.postgresql import UUID, INET, CIDR, JSONB
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class User(Base):
    """App users/devices"""
    __tablename__ = "users"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    device_id: Mapped[str] = mapped_column(String(128), unique=True, nullable=False, index=True)
    platform: Mapped[str] = mapped_column(String(16), nullable=False)
    app_version: Mapped[Optional[str]] = mapped_column(String(32))
    os_version: Mapped[Optional[str]] = mapped_column(String(32))
    first_seen_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    last_seen_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    uninstalled_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict, nullable=False)

    sessions: Mapped[List["Session"]] = relationship("Session", back_populates="user", cascade="all, delete-orphan")
    token_usage: Mapped[List["TokenUsage"]] = relationship("TokenUsage", back_populates="user", cascade="all, delete-orphan")
    feature_events: Mapped[List["FeatureEvent"]] = relationship("FeatureEvent", back_populates="user", cascade="all, delete-orphan")
    install_events: Mapped[List["InstallEvent"]] = relationship("InstallEvent", back_populates="user", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_users_last_seen", "last_seen_at"),
        Index("ix_users_platform", "platform"),
    )


class Session(Base):
    """User sessions"""
    __tablename__ = "sessions"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    ended_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    duration_sec: Mapped[Optional[int]] = mapped_column(Integer)
    message_count: Mapped[int] = mapped_column(Integer, default=0)
    voice_call_sec: Mapped[int] = mapped_column(Integer, default=0)
    video_call_sec: Mapped[int] = mapped_column(Integer, default=0)
    fer_detections: Mapped[int] = mapped_column(Integer, default=0)
    gifts_sent: Mapped[int] = mapped_column(Integer, default=0)
    mods_used: Mapped[List[str]] = mapped_column(ARRAY(Text), default=list)
    client_ip: Mapped[Optional[str]] = mapped_column(INET, index=True)
    country: Mapped[Optional[str]] = mapped_column(String(2))
    city: Mapped[Optional[str]] = mapped_column(String(128))
    isp: Mapped[Optional[str]] = mapped_column(String(128))
    asn: Mapped[Optional[int]] = mapped_column(Integer)
    user_agent: Mapped[Optional[str]] = mapped_column(Text)
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict)

    user: Mapped["User"] = relationship("User", back_populates="sessions")
    token_usage: Mapped[List["TokenUsage"]] = relationship("TokenUsage", back_populates="session")
    feature_events: Mapped[List["FeatureEvent"]] = relationship("FeatureEvent", back_populates="session")

    __table_args__ = (
        Index("ix_sessions_started_at", "started_at"),
        Index("ix_sessions_client_ip", "client_ip"),
    )


class TokenUsage(Base):
    """Daily token usage per user/provider/model"""
    __tablename__ = "token_usage"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    session_id: Mapped[Optional[uuid4]] = mapped_column(UUID(as_uuid=True), ForeignKey("sessions.id", ondelete="SET NULL"), index=True)
    provider: Mapped[str] = mapped_column(String(32), nullable=False)
    model: Mapped[str] = mapped_column(String(128), nullable=False)
    date: Mapped[date] = mapped_column(Date, server_default=func.current_date(), nullable=False, index=True)
    prompt_tokens: Mapped[int] = mapped_column(BigInteger, default=0)
    completion_tokens: Mapped[int] = mapped_column(BigInteger, default=0)
    total_tokens: Mapped[int] = mapped_column(BigInteger, default=0)
    request_count: Mapped[int] = mapped_column(Integer, default=0)
    error_count: Mapped[int] = mapped_column(Integer, default=0)
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict)

    user: Mapped["User"] = relationship("User", back_populates="token_usage")
    session: Mapped[Optional["Session"]] = relationship("Session", back_populates="token_usage")

    __table_args__ = (
        UniqueConstraint("user_id", "provider", "model", "date", name="uq_token_usage_daily"),
        Index("ix_token_usage_session", "session_id"),
    )


class FeatureEvent(Base):
    """Feature usage events"""
    __tablename__ = "feature_events"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    session_id: Mapped[Optional[uuid4]] = mapped_column(UUID(as_uuid=True), ForeignKey("sessions.id", ondelete="SET NULL"), index=True)
    event_type: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    event_subtype: Mapped[Optional[str]] = mapped_column(String(64))
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False, index=True)
    duration_ms: Mapped[Optional[int]] = mapped_column(Integer)
    success: Mapped[bool] = mapped_column(Boolean, default=True)
    error_code: Mapped[Optional[str]] = mapped_column(String(64))
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict)

    user: Mapped["User"] = relationship("User", back_populates="feature_events")
    session: Mapped[Optional["Session"]] = relationship("Session", back_populates="feature_events")

    __table_args__ = (
        Index("ix_feature_events_user_ts", "user_id", "timestamp"),
        Index("ix_feature_events_type", "event_type"),
    )


class InstallEvent(Base):
    """Install/uninstall tracking"""
    __tablename__ = "install_events"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    event_type: Mapped[str] = mapped_column(String(16), nullable=False, index=True)  # install, uninstall, open, update
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False, index=True)
    app_version: Mapped[Optional[str]] = mapped_column(String(32))
    os_version: Mapped[Optional[str]] = mapped_column(String(32))
    client_ip: Mapped[Optional[str]] = mapped_column(INET)
    country: Mapped[Optional[str]] = mapped_column(String(2))
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict)

    user: Mapped["User"] = relationship("User", back_populates="install_events")

    __table_args__ = (
        Index("ix_install_events_user_ts", "user_id", "timestamp"),
        Index("ix_install_events_type", "event_type"),
    )


class RetentionCohort(Base):
    """Daily retention cohorts"""
    __tablename__ = "retention_cohorts"

    cohort_date: Mapped[date] = mapped_column(Date, primary_key=True)
    day: Mapped[int] = mapped_column(Integer, primary_key=True)  # 0, 1, 7, 30
    total_installed: Mapped[int] = mapped_column(Integer, nullable=False)
    active_users: Mapped[int] = mapped_column(Integer, nullable=False)
    retention_rate: Mapped[float] = mapped_column(nullable=False)


class ThreatLog(Base):
    """Threat intelligence log"""
    __tablename__ = "threat_logs"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False, index=True)
    client_ip: Mapped[str] = mapped_column(INET, nullable=False, index=True)
    user_agent: Mapped[Optional[str]] = mapped_column(Text)
    headers: Mapped[dict] = mapped_column(JSONB, default=dict)
    payload: Mapped[Optional[dict]] = mapped_column(JSONB)
    endpoint: Mapped[Optional[str]] = mapped_column(String(256))
    method: Mapped[Optional[str]] = mapped_column(String(16))
    threat_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    severity: Mapped[str] = mapped_column(String(16), nullable=False, default="medium", index=True)
    confidence: Mapped[float] = mapped_column(default=0.5)
    geo_country: Mapped[Optional[str]] = mapped_column(String(2))
    geo_city: Mapped[Optional[str]] = mapped_column(String(128))
    asn: Mapped[Optional[int]] = mapped_column(Integer)
    isp: Mapped[Optional[str]] = mapped_column(String(128))
    is_blocked: Mapped[bool] = mapped_column(Boolean, default=False)
    blocked_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    blocked_reason: Mapped[Optional[str]] = mapped_column(Text)
    reviewed_by: Mapped[Optional[uuid4]] = mapped_column(UUID(as_uuid=True))
    reviewed_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict)

    __table_args__ = (
        Index("ix_threat_logs_ts", "timestamp"),
        Index("ix_threat_logs_reviewed", "reviewed_at", postgresql_where=text("reviewed_at IS NOT NULL")),
    )


class IPBlock(Base):
    """IP blocklist with CIDR support"""
    __tablename__ = "ip_blocks"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    ip_cidr: Mapped[str] = mapped_column(CIDR, nullable=False)
    block_type: Mapped[str] = mapped_column(String(16), nullable=False, default="permanent")  # permanent, temporary
    reason: Mapped[str] = mapped_column(Text, nullable=False)
    threat_count: Mapped[int] = mapped_column(Integer, default=0)
    created_by: Mapped[Optional[uuid4]] = mapped_column(UUID(as_uuid=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    expires_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    metadata: Mapped[dict] = mapped_column(JSONB, default=dict)

    __table_args__ = (
        Index("ix_ip_blocks_cidr", "ip_cidr", postgresql_using="gist"),
        Index("ix_ip_blocks_active", "is_active", postgresql_where=text("is_active")),
    )


class AutoBlockRule(Base):
    """Auto-blocking configuration rules"""
    __tablename__ = "auto_block_rules"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    name: Mapped[str] = mapped_column(String(128), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text)
    threat_type: Mapped[Optional[str]] = mapped_column(String(64))
    min_threat_count: Mapped[int] = mapped_column(Integer, nullable=False)
    window_minutes: Mapped[int] = mapped_column(Integer, nullable=False)
    block_duration_minutes: Mapped[Optional[int]] = mapped_column(Integer)  # null = permanent
    severity_threshold: Mapped[Optional[str]] = mapped_column(String(16))  # low, medium, high, critical
    is_enabled: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class AdminUser(Base):
    """Admin dashboard users"""
    __tablename__ = "admin_users"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    email: Mapped[str] = mapped_column(String(256), unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(256), nullable=False)
    name: Mapped[Optional[str]] = mapped_column(String(128))
    role: Mapped[str] = mapped_column(String(32), default="admin")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    last_login_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    totp_secret: Mapped[Optional[str]] = mapped_column(String(64))


class APIKey(Base):
    """API keys for analytics ingestion"""
    __tablename__ = "api_keys"

    id: Mapped[uuid4] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    name: Mapped[str] = mapped_column(String(128), nullable=False)
    key_hash: Mapped[str] = mapped_column(String(256), nullable=False)
    key_prefix: Mapped[str] = mapped_column(String(16), nullable=False)
    scopes: Mapped[List[str]] = mapped_column(ARRAY(Text), default=list)
    rate_limit: Mapped[int] = mapped_column(Integer, default=1000)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    last_used_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    expires_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())