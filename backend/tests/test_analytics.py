"""Tests for Analytics Service"""

import pytest
from datetime import date, datetime, timedelta
from uuid import uuid4

from datacenter.analytics.service import AnalyticsService, ThreatService, IPBlockService
from datacenter.analytics.schemas import (
    InstallRequest, SessionStartRequest, SessionEndRequest,
    FeatureEventRequest, TokenUsageRequest,
)
from datacenter.models import User, Session, TokenUsage, FeatureEvent, InstallEvent
from datacenter.threat_detection.models import ThreatType, Severity


class TestAnalyticsService:
    """Test analytics service methods"""

    @pytest.mark.asyncio
    async def test_register_install_new_user(self, db_session, test_factory):
        """Test registering a new user install"""
        service = AnalyticsService(db_session)

        user, is_new = await service.register_install(
            device_id="test-device-123",
            platform="android",
            app_version="3.1.2",
            os_version="14",
            client_ip="192.168.1.1",
            country="IN",
        )

        assert is_new is True
        assert user.device_id == "test-device-123"
        assert user.platform == "android"
        assert user.is_active is True

        # Verify install event was created
        from sqlalchemy import select
        stmt = select(InstallEvent).where(InstallEvent.user_id == user.id)
        result = await db_session.execute(stmt)
        events = result.scalars().all()
        assert len(events) == 1
        assert events[0].event_type == "install"

    @pytest.mark.asyncio
    async def test_register_install_existing_user(self, db_session, test_factory):
        """Test registering install for existing user"""
        service = AnalyticsService(db_session)

        # Register first time
        user1, is_new1 = await service.register_install(
            device_id="test-device-456",
            platform="android",
        )
        assert is_new1 is True

        # Register again
        user2, is_new2 = await service.register_install(
            device_id="test-device-456",
            platform="ios",  # Different platform
            app_version="3.1.3",
        )
        assert is_new2 is False
        assert user2.id == user1.id
        assert user2.platform == "ios"  # Updated
        assert user2.app_version == "3.1.3"  # Updated

    @pytest.mark.asyncio
    async def test_register_uninstall(self, db_session, test_factory):
        """Test registering uninstall event"""
        service = AnalyticsService(db_session)

        user, _ = await service.register_install(
            device_id="test-device-789",
            platform="android",
        )

        # Register uninstall
        user2, is_new = await service.register_install(
            device_id="test-device-789",
            platform="android",
            event_type="uninstall",
        )

        assert is_new is False
        assert user2.is_active is False
        assert user2.uninstalled_at is not None

        # Verify uninstall event
        from sqlalchemy import select
        stmt = select(InstallEvent).where(
            InstallEvent.user_id == user.id,
            InstallEvent.event_type == "uninstall"
        )
        result = await db_session.execute(stmt)
        events = result.scalars().all()
        assert len(events) == 1

    @pytest.mark.asyncio
    async def test_start_and_end_session(self, db_session, test_factory):
        """Test session start and end"""
        service = AnalyticsService(db_session)

        user, _ = await service.register_install(
            device_id="test-device-session",
            platform="android",
        )

        # Start session
        session = await service.start_session(
            user_id=user.id,
            client_ip="10.0.0.1",
            user_agent="TestAgent/1.0",
        )

        assert session.user_id == user.id
        assert session.client_ip == "10.0.0.1"

        # End session
        ended = await service.end_session(
            session_id=session.id,
            message_count=10,
            voice_call_sec=60,
            fer_detections=2,
            gifts_sent=1,
            mods_used=["pyaari", "nakhrewali"],
        )

        assert ended is not None
        assert ended.message_count == 10
        assert ended.voice_call_sec == 60
        assert ended.fer_detections == 2
        assert ended.gifts_sent == 1
        assert ended.mods_used == ["pyaari", "nakhrewali"]
        assert ended.duration_sec is not None
        assert ended.ended_at is not None

    @pytest.mark.asyncio
    async def test_log_feature_event(self, db_session, test_factory):
        """Test logging feature events"""
        service = AnalyticsService(db_session)

        user, _ = await service.register_install(
            device_id="test-device-feature",
            platform="android",
        )

        session = await service.start_session(user_id=user.id)

        event = await service.log_feature_event(
            user_id=user.id,
            session_id=session.id,
            event_type="chat",
            event_subtype="text",
            duration_ms=1500,
            success=True,
            metadata={"provider": "groq", "tokens": 156},
        )

        assert event.event_type == "chat"
        assert event.event_subtype == "text"
        assert event.duration_ms == 1500
        assert event.success is True
        assert event.metadata["provider"] == "groq"

    @pytest.mark.asyncio
    async def test_log_token_usage(self, db_session, test_factory):
        """Test logging token usage"""
        service = AnalyticsService(db_session)

        user, _ = await service.register_install(
            device_id="test-device-tokens",
            platform="android",
        )

        session = await service.start_session(user_id=user.id)

        # Log token usage
        token_usage = await service.log_token_usage(
            user_id=user.id,
            provider="groq",
            model="qwen/qwen3.8-27b",
            prompt_tokens=100,
            completion_tokens=50,
            request_count=1,
            session_id=session.id,
        )

        assert token_usage.prompt_tokens == 100
        assert token_usage.completion_tokens == 50
        assert token_usage.total_tokens == 150

        # Log more tokens for same day (should upsert)
        token_usage2 = await service.log_token_usage(
            user_id=user.id,
            provider="groq",
            model="qwen/qwen3.8-27b",
            prompt_tokens=200,
            completion_tokens=100,
            request_count=1,
        )

        assert token_usage2.prompt_tokens == 300  # 100 + 200
        assert token_usage2.completion_tokens == 150  # 50 + 100
        assert token_usage2.total_tokens == 450
        assert token_usage2.request_count == 2


class TestThreatService:
    """Test threat service methods"""

    @pytest.mark.asyncio
    async def test_log_threat(self, db_session, test_factory):
        """Test logging threat event"""
        service = ThreatService(db_session)

        threat = await service.log_threat(
            client_ip="1.2.3.4",
            user_agent="TestAgent/1.0",
            headers={"x-forwarded-for": "1.2.3.4"},
            payload={"message": "test"},
            endpoint="/chat",
            method="POST",
            threat_type=ThreatType.MALFORMED_PAYLOAD,
            severity=Severity.HIGH,
            confidence=0.9,
            geo_data={"country": "US", "city": "New York", "asn": 1234, "isp": "Test ISP"},
        )

        assert threat.client_ip == "1.2.3.4"
        assert threat.threat_type == ThreatType.MALFORMED_PAYLOAD
        assert threat.severity == Severity.HIGH
        assert threat.confidence == 0.9
        assert threat.geo_country == "US"

    @pytest.mark.asyncio
    async def test_get_threats_pagination(self, db_session, test_factory):
        """Test getting threats with pagination"""
        service = ThreatService(db_session)

        # Create multiple threats
        for i in range(5):
            await service.log_threat(
                client_ip=f"1.2.3.{i}",
                endpoint="/chat",
                method="POST",
                threat_type=ThreatType.MALFORMED_PAYLOAD,
                severity=Severity.MEDIUM,
            )

        # Get first page
        total, threats = await service.get_threats(page=1, limit=2)
        assert total == 5
        assert len(threats) == 2

        # Get second page
        total, threats = await service.get_threats(page=2, limit=2)
        assert total == 5
        assert len(threats) == 2

    @pytest.mark.asyncio
    async def test_filter_threats(self, db_session, test_factory):
        """Test filtering threats"""
        service = ThreatService(db_session)

        await service.log_threat(
            client_ip="1.2.3.4",
            threat_type=ThreatType.RE_TOOLS_FRIDA,
            severity=Severity.CRITICAL,
        )
        await service.log_threat(
            client_ip="5.6.7.8",
            threat_type=ThreatType.MALFORMED_PAYLOAD,
            severity=Severity.MEDIUM,
        )

        # Filter by severity
        total, threats = await service.get_threats(severity="critical")
        assert total == 1
        assert threats[0].severity == Severity.CRITICAL

        # Filter by threat type
        total, threats = await service.get_threats(threat_type="malformed_payload")
        assert total == 1
        assert threats[0].threat_type == ThreatType.MALFORMED_PAYLOAD


class TestIPBlockService:
    """Test IP block service methods"""

    @pytest.mark.asyncio
    async def test_block_and_unblock_ip(self, db_session, test_factory):
        """Test blocking and unblocking IP"""
        service = IPBlockService(db_session)

        # Block IP
        block = await service.block_ip(
            ip_cidr="1.2.3.4/32",
            block_type="permanent",
            reason="Test block",
        )

        assert block.ip_cidr == "1.2.3.4/32"
        assert block.block_type == "permanent"
        assert block.is_active is True

        # Check IP is blocked
        checked = await service.check_ip_blocked("1.2.3.4")
        assert checked is not None
        assert checked.id == block.id

        # Unblock
        success = await service.unblock_ip(block.id)
        assert success is True

        # Check IP is no longer blocked
        checked = await service.check_ip_blocked("1.2.3.4")
        assert checked is None

    @pytest.mark.asyncio
    async def test_block_cidr(self, db_session, test_factory):
        """Test blocking CIDR range"""
        service = IPBlockService(db_session)

        block = await service.block_ip(
            ip_cidr="1.2.3.0/24",
            block_type="temporary",
            reason="CIDR block test",
            expires_at=datetime.utcnow() + timedelta(hours=1),
        )

        # Check IPs in range
        blocked = await service.check_ip_blocked("1.2.3.100")
        assert blocked is not None
        assert blocked.id == block.id

        blocked = await service.check_ip_blocked("1.2.3.200")
        assert blocked is not None

        # Check IP outside range
        blocked = await service.check_ip_blocked("1.2.4.1")
        assert blocked is None

    @pytest.mark.asyncio
    async def test_overlapping_blocks_rejected(self, db_session, test_factory):
        """Test that overlapping blocks are rejected"""
        service = IPBlockService(db_session)

        await service.block_ip("1.2.3.0/24", reason="First block")

        # Try to block overlapping range
        with pytest.raises(ValueError, match="Overlaps"):
            await service.block_ip("1.2.3.128/25", reason="Overlapping block")

        # Try to block contained range
        with pytest.raises(ValueError, match="Overlaps"):
            await service.block_ip("1.2.3.4/32", reason="Contained block")

    @pytest.mark.asyncio
    async def test_temporary_block_expiry(self, db_session, test_factory):
        """Test temporary block expiry"""
        service = IPBlockService(db_session)

        # Create expired block
        block = await service.block_ip(
            ip_cidr="1.2.3.4/32",
            block_type="temporary",
            reason="Expired block",
            expires_at=datetime.utcnow() - timedelta(hours=1),
        )

        # Cleanup should deactivate it
        cleaned = await service.cleanup_expired()
        assert cleaned == 1

        # Should no longer be blocked
        checked = await service.check_ip_blocked("1.2.3.4")
        assert checked is None


from datetime import datetime, timedelta  # noqa: E402