"""Pytest Configuration & Fixtures"""

import asyncio
import os
import pytest
import pytest_asyncio
from typing import AsyncGenerator
from uuid import uuid4

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import NullPool

from datacenter.models import Base
from datacenter.database import get_db
from datacenter.redis_client import get_redis, close_redis


# Test database URL (uses separate test database)
TEST_DATABASE_URL = os.getenv(
    "TEST_DATABASE_URL",
    "postgresql+asyncpg://postgres:postgres@localhost:5432/sofia_test"
)

# Test Redis URL
TEST_REDIS_URL = os.getenv("TEST_REDIS_URL", "redis://localhost:6379/1")


@pytest.fixture(scope="session")
def event_loop():
    """Create event loop for async tests"""
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()


@pytest_asyncio.fixture(scope="session")
async def test_engine():
    """Create test database engine"""
    engine = create_async_engine(
        TEST_DATABASE_URL,
        echo=False,
        poolclass=NullPool,
    )

    # Create all tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield engine

    # Cleanup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await engine.dispose()


@pytest_asyncio.fixture
async def db_session(test_engine) -> AsyncGenerator[AsyncSession, None]:
    """Create test database session with transaction rollback"""
    async_session = async_sessionmaker(
        test_engine,
        class_=AsyncSession,
        expire_on_commit=False,
        autoflush=False,
    )

    async with async_session() as session:
        # Begin transaction
        async with session.begin():
            yield session
            # Rollback after test
            await session.rollback()


@pytest_asyncio.fixture
async def redis_client():
    """Create test Redis client"""
    import redis.asyncio as redis
    client = redis.Redis.from_url(TEST_REDIS_URL, decode_responses=True)
    yield client
    await client.flushdb()
    await client.close()


# Override FastAPI dependencies
@pytest.fixture
def override_get_db(db_session):
    """Override get_db dependency"""
    async def _override():
        yield db_session
    return _override


@pytest.fixture
def override_get_redis(redis_client):
    """Override get_redis dependency"""
    async def _override():
        yield redis_client
    return _override


# Test data factories
class TestDataFactory:
    """Factory for creating test data"""

    @staticmethod
    def user_data(**overrides) -> dict:
        from datacenter.models import User
        data = {
            "device_id": f"test-device-{uuid4().hex[:8]}",
            "platform": "android",
            "app_version": "3.1.2",
            "os_version": "14",
        }
        data.update(overrides)
        return data

    @staticmethod
    def session_data(user_id, **overrides) -> dict:
        from datacenter.models import Session
        data = {
            "user_id": user_id,
            "client_ip": "192.168.1.100",
            "country": "IN",
            "city": "Mumbai",
            "isp": "Jio",
            "asn": 55836,
        }
        data.update(overrides)
        return data

    @staticmethod
    def threat_data(**overrides) -> dict:
        from datacenter.threat_detection.models import ThreatEvent, ThreatType, Severity
        data = {
            "client_ip": "1.2.3.4",
            "endpoint": "/chat",
            "method": "POST",
            "threat_type": ThreatType.MALFORMED_PAYLOAD,
            "severity": Severity.MEDIUM,
            "confidence": 0.8,
        }
        data.update(overrides)
        return data

    @staticmethod
    def ip_block_data(**overrides) -> dict:
        from datacenter.models import IPBlock
        data = {
            "ip_cidr": "1.2.3.4/32",
            "block_type": "permanent",
            "reason": "Test block",
        }
        data.update(overrides)
        return data


@pytest.fixture
def test_factory():
    return TestDataFactory