"""Tests for Admin Authentication & Dashboard"""

import pytest
from datetime import datetime, timedelta
from uuid import uuid4

from datacenter.admin.auth import (
    hash_password, verify_password,
    generate_totp_secret, verify_totp, get_totp_uri,
    create_access_token, create_refresh_token,
    decode_token, refresh_access_token,
    create_admin_user, authenticate_admin, get_admin_by_id,
    create_admin_tokens, validate_admin_token, revoke_admin_token,
)
from datacenter.admin.ip_blocks import IPBlockService, AutoBlockRuleService
from datacenter.admin.auto_block import AutoBlockEngine
from datacenter.models import AdminUser, IPBlock, AutoBlockRule
from datacenter.threat_detection.models import ThreatType, Severity


class TestAdminAuth:
    """Test admin authentication"""

    def test_password_hashing(self):
        """Test password hashing and verification"""
        password = "secure_password_123"
        hashed = hash_password(password)

        assert verify_password(password, hashed) is True
        assert verify_password("wrong_password", hashed) is False

    def test_totp_generation_and_verification(self):
        """Test TOTP secret generation and verification"""
        secret = generate_totp_secret()
        assert len(secret) == 32  # Base32 encoded

        # Generate valid token
        import pyotp
        totp = pyotp.TOTP(secret)
        token = totp.now()

        assert verify_totp(secret, token) is True
        assert verify_totp(secret, "000000") is False

    def test_totp_uri_generation(self):
        """Test TOTP provisioning URI"""
        secret = generate_totp_secret()
        uri = get_totp_uri("admin@example.com", secret)

        assert "otpauth://totp/" in uri
        assert "admin@example.com" in uri
        assert secret in uri

    def test_jwt_token_creation_and_decoding(self):
        """Test JWT access and refresh token creation"""
        data = {"sub": str(uuid4()), "email": "admin@example.com", "role": "admin"}

        access_token = create_access_token(data)
        refresh_token = create_refresh_token(data)

        # Decode tokens
        access_payload = decode_token(access_token)
        refresh_payload = decode_token(refresh_token)

        assert access_payload["sub"] == data["sub"]
        assert access_payload["email"] == data["email"]
        assert access_payload["type"] == "access"

        assert refresh_payload["sub"] == data["sub"]
        assert refresh_payload["type"] == "refresh"

    def test_token_refresh(self):
        """Test access token refresh from refresh token"""
        data = {"sub": str(uuid4()), "email": "admin@example.com", "role": "admin"}
        refresh_token = create_refresh_token(data)

        new_access = refresh_access_token(refresh_token)
        assert new_access is not None

        payload = decode_token(new_access)
        assert payload["type"] == "access"
        assert payload["sub"] == data["sub"]

    @pytest.mark.asyncio
    async def test_create_admin_user(self, db_session):
        """Test creating admin user"""
        admin = await create_admin_user(
            email="admin@example.com",
            password="secure_password",
            name="Test Admin",
            role="admin",
            require_totp=True,
        )

        assert admin.email == "admin@example.com"
        assert admin.name == "Test Admin"
        assert admin.role == "admin"
        assert admin.is_active is True
        assert admin.totp_secret is not None

        # Verify password
        assert verify_password("secure_password", admin.password_hash)

        # Duplicate email should fail
        with pytest.raises(ValueError, match="Email already registered"):
            await create_admin_user(
                email="admin@example.com",
                password="another_password",
            )

    @pytest.mark.asyncio
    async def test_authenticate_admin(self, db_session):
        """Test admin authentication"""
        # Create admin with TOTP
        await create_admin_user(
            email="auth@example.com",
            password="password123",
            require_totp=True,
        )

        import pyotp
        admin = await authenticate_admin("auth@example.com", "password123", "000000")
        assert admin is None  # Wrong TOTP

        # Need valid TOTP
        from datacenter.models import AdminUser
        from sqlalchemy import select
        stmt = select(AdminUser).where(AdminUser.email == "auth@example.com")
        result = await db_session.execute(stmt)
        admin_user = result.scalar_one()
        valid_totp = pyotp.TOTP(admin_user.totp_secret).now()

        admin = await authenticate_admin("auth@example.com", "password123", valid_totp)
        assert admin is not None
        assert admin.email == "auth@example.com"

        # Wrong password
        admin = await authenticate_admin("auth@example.com", "wrong", valid_totp)
        assert admin is None

    @pytest.mark.asyncio
    async def test_authenticate_admin_no_totp(self, db_session):
        """Test admin authentication without TOTP"""
        await create_admin_user(
            email="nototp@example.com",
            password="password123",
            require_totp=False,
        )

        admin = await authenticate_admin("nototp@example.com", "password123", None)
        assert admin is not None

    @pytest.mark.asyncio
    async def test_admin_tokens(self, db_session):
        """Test admin token creation and validation"""
        await create_admin_user(
            email="token@example.com",
            password="password123",
            require_totp=False,
        )

        from datacenter.models import AdminUser
        from sqlalchemy import select
        stmt = select(AdminUser).where(AdminUser.email == "token@example.com")
        result = await db_session.execute(stmt)
        admin = result.scalar_one()

        tokens = await create_admin_tokens(admin)
        assert "access_token" in tokens
        assert "refresh_token" in tokens

        # Validate access token
        payload = await validate_admin_token(tokens["access_token"])
        assert payload is not None
        assert payload["sub"] == str(admin.id)

        # Revoke token
        await revoke_admin_token(tokens["access_token"])
        payload = await validate_admin_token(tokens["access_token"])
        assert payload is None


class TestIPBlockAdmin:
    """Test IP block admin operations"""

    @pytest.mark.asyncio
    async def test_create_permanent_block(self, db_session):
        """Test creating permanent IP block"""
        service = IPBlockService(db_session)

        block = await service.block_ip(
            ip_cidr="1.2.3.4/32",
            block_type="permanent",
            reason="Test permanent block",
            created_by=uuid4(),
        )

        assert block.block_type == "permanent"
        assert block.expires_at is None
        assert block.is_active is True

    @pytest.mark.asyncio
    async def test_create_temporary_block(self, db_session):
        """Test creating temporary IP block"""
        service = IPBlockService(db_session)

        expires = datetime.utcnow() + timedelta(hours=1)
        block = await service.block_ip(
            ip_cidr="5.6.7.8/32",
            block_type="temporary",
            reason="Test temporary block",
            expires_at=expires,
        )

        assert block.block_type == "temporary"
        assert block.expires_at is not None
        assert abs((block.expires_at - expires).total_seconds()) < 5

    @pytest.mark.asyncio
    async def test_cidr_normalization(self, db_session):
        """Test CIDR normalization"""
        service = IPBlockService(db_session)

        block = await service.block_ip("1.2.3.4", reason="Test")  # No prefix
        assert block.ip_cidr == "1.2.3.4/32"

        block = await service.block_ip("1.2.3.0/255.255.255.0", reason="Test")  # Netmask
        assert block.ip_cidr == "1.2.3.0/24"

    @pytest.mark.asyncio
    async def test_list_blocks_pagination(self, db_session):
        """Test listing blocks with pagination"""
        service = IPBlockService(db_session)

        for i in range(5):
            await service.block_ip(f"1.2.3.{i}/32", reason=f"Block {i}")

        total, blocks = await service.get_blocks(page=1, limit=2)
        assert total == 5
        assert len(blocks) == 2

        total, blocks = await service.get_blocks(page=2, limit=2)
        assert total == 5
        assert len(blocks) == 2

    @pytest.mark.asyncio
    async def test_search_blocks(self, db_session):
        """Test searching blocks"""
        service = IPBlockService(db_session)

        await service.block_ip("1.2.3.4/32", reason="Specific block")
        await service.block_ip("5.6.7.8/32", reason="Another block")

        total, blocks = await service.get_blocks(search="Specific")
        assert total == 1
        assert blocks[0].reason == "Specific block"


class TestAutoBlockRuleAdmin:
    """Test auto-block rule admin operations"""

    @pytest.mark.asyncio
    async def test_create_rule(self, db_session):
        """Test creating auto-block rule"""
        service = AutoBlockRuleService(db_session)

        rule = await service.create_rule(
            name="Test Rule",
            description="Test description",
            threat_type="malformed_payload",
            min_threat_count=10,
            window_minutes=60,
            block_duration_minutes=30,
            severity_threshold="high",
        )

        assert rule.name == "Test Rule"
        assert rule.threat_type == "malformed_payload"
        assert rule.min_threat_count == 10
        assert rule.block_duration_minutes == 30
        assert rule.severity_threshold == "high"
        assert rule.is_enabled is True

    @pytest.mark.asyncio
    async def test_update_rule(self, db_session):
        """Test updating auto-block rule"""
        service = AutoBlockRuleService(db_session)

        rule = await service.create_rule(
            name="Original",
            min_threat_count=5,
            window_minutes=30,
        )

        updated = await service.update_rule(rule.id, name="Updated", min_threat_count=20)
        assert updated.name == "Updated"
        assert updated.min_threat_count == 20
        assert updated.updated_at > rule.updated_at

    @pytest.mark.asyncio
    async def test_delete_rule(self, db_session):
        """Test deleting auto-block rule"""
        service = AutoBlockRuleService(db_session)

        rule = await service.create_rule(
            name="To Delete",
            min_threat_count=10,
            window_minutes=60,
        )

        success = await service.delete_rule(rule.id)
        assert success is True

        # Verify deleted
        from sqlalchemy import select
        stmt = select(AutoBlockRule).where(AutoBlockRule.id == rule.id)
        result = await db_session.execute(stmt)
        assert result.scalar_one_or_none() is None


class TestAutoBlockEngine:
    """Test auto-block engine"""

    @pytest.mark.asyncio
    async def test_should_block(self, db_session):
        """Test auto-block decision"""
        from datacenter.redis_client import get_redis, increment_threat_count

        redis = get_redis()
        await redis.flushdb()

        engine = AutoBlockEngine(db_session)

        # Create rule: 5 threats in 60 min = block
        rule_service = AutoBlockRuleService(db_session)
        await rule_service.create_rule(
            name="Test Auto Block",
            threat_type="malformed_payload",
            min_threat_count=5,
            window_minutes=60,
            severity_threshold="medium",
        )

        # Simulate 4 threats (below threshold)
        for _ in range(4):
            await increment_threat_count("1.2.3.4")

        rule = await engine.should_block("1.2.3.4", ThreatType.MALFORMED_PAYLOAD, Severity.HIGH)
        assert rule is None  # Below threshold

        # 5th threat
        await increment_threat_count("1.2.3.4")
        rule = await engine.should_block("1.2.3.4", ThreatType.MALFORMED_PAYLOAD, Severity.HIGH)
        assert rule is not None
        assert rule.name == "Test Auto Block"

    @pytest.mark.asyncio
    async def test_severity_threshold(self, db_session):
        """Test severity threshold filtering"""
        from datacenter.redis_client import get_redis, increment_threat_count

        redis = get_redis()
        await redis.flushdb()

        engine = AutoBlockEngine(db_session)

        # Rule triggers only on high/critical
        rule_service = AutoBlockRuleService(db_session)
        await rule_service.create_rule(
            name="High Severity Only",
            min_threat_count=1,
            window_minutes=60,
            severity_threshold="high",
        )

        # Low severity should not trigger
        await increment_threat_count("1.2.3.4")
        rule = await engine.should_block("1.2.3.4", ThreatType.MALFORMED_PAYLOAD, Severity.LOW)
        assert rule is None

        # High severity should trigger
        rule = await engine.should_block("1.2.3.4", ThreatType.MALFORMED_PAYLOAD, Severity.HIGH)
        assert rule is not None

    @pytest.mark.asyncio
    async def test_execute_auto_block(self, db_session):
        """Test auto-block execution"""
        from datacenter.redis_client import get_redis, increment_threat_count

        redis = get_redis()
        await redis.flushdb()

        engine = AutoBlockEngine(db_session)

        rule_service = AutoBlockRuleService(db_session)
        await rule_service.create_rule(
            name="Auto Block 1hr",
            threat_type="re_tools_frida",
            min_threat_count=3,
            window_minutes=60,
            block_duration_minutes=60,
        )

        # Trigger block
        for _ in range(3):
            await increment_threat_count("1.2.3.4")

        block = await engine.execute_auto_block(
            "1.2.3.4",
            ThreatType.RE_TOOLS_FRIDA,
            Severity.CRITICAL,
        )

        assert block is not None
        assert block.block_type == "temporary"
        assert block.expires_at is not None
        assert "Auto Block 1hr" in block.reason