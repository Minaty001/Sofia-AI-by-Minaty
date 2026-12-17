"""Redis Client - Connection Pool & Helpers"""

import os
import json
from typing import Optional, Any, List
from contextlib import asynccontextmanager

import redis.asyncio as redis
from redis.asyncio import Redis
from redis.exceptions import RedisError


# Redis URL from environment
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")

# Connection pool
_redis_pool: Optional[redis.ConnectionPool] = None
_redis_client: Optional[Redis] = None


def get_redis_pool() -> redis.ConnectionPool:
    """Get or create Redis connection pool"""
    global _redis_pool
    if _redis_pool is None:
        _redis_pool = redis.ConnectionPool.from_url(
            REDIS_URL,
            max_connections=int(os.getenv("REDIS_MAX_CONNECTIONS", "50")),
            decode_responses=True,
            socket_timeout=5,
            socket_connect_timeout=5,
            retry_on_timeout=True,
        )
    return _redis_pool


def get_redis() -> Redis:
    """Get Redis client instance"""
    global _redis_client
    if _redis_client is None:
        _redis_client = redis.Redis(connection_pool=get_redis_pool())
    return _redis_client


async def close_redis() -> None:
    """Close Redis connections"""
    global _redis_pool, _redis_client
    if _redis_client:
        await _redis_client.close()
        _redis_client = None
    if _redis_pool:
        await _redis_pool.disconnect()
        _redis_pool = None


@asynccontextmanager
async def get_redis_conn() -> Any:
    """Get Redis connection from pool"""
    client = get_redis()
    try:
        yield client
    except RedisError:
        raise


# ========== Helper Functions ==========

async def set_json(key: str, value: dict, ttl: int = 3600) -> bool:
    """Set JSON value with TTL"""
    try:
        client = get_redis()
        await client.set(key, json.dumps(value), ex=ttl)
        return True
    except RedisError:
        return False


async def get_json(key: str) -> Optional[dict]:
    """Get JSON value"""
    try:
        client = get_redis()
        data = await client.get(key)
        return json.loads(data) if data else None
    except (RedisError, json.JSONDecodeError):
        return None


async def incr_with_ttl(key: str, ttl: int = 3600) -> int:
    """Increment counter with TTL (sets TTL on first increment)"""
    client = get_redis()
    pipe = client.pipeline()
    pipe.incr(key)
    pipe.expire(key, ttl, nx=True)
    results = await pipe.execute()
    return results[0]


async def get_int(key: str, default: int = 0) -> int:
    """Get integer value"""
    try:
        client = get_redis()
        val = await client.get(key)
        return int(val) if val else default
    except (RedisError, ValueError):
        return default


# ========== Rate Limiting ==========

async def check_rate_limit(
    key: str,
    limit: int,
    window_seconds: int = 60,
    block_duration: int = 0
) -> tuple[bool, int, int]:
    """
    Check rate limit using sliding window.
    Returns: (allowed, current_count, ttl_seconds)
    """
    client = get_redis()
    now = int(time.time())
    window_start = now - window_seconds

    # Use sorted set for sliding window
    pipe = client.pipeline()
    pipe.zremrangebyscore(key, 0, window_start)
    pipe.zcard(key)
    pipe.zadd(key, {f"{now}:{os.urandom(4).hex()}": now})
    pipe.expire(key, window_seconds + 1)
    results = await pipe.execute()

    current_count = results[1] + 1  # +1 for the one we just added

    if current_count > limit:
        # Remove the one we just added since we're over limit
        await client.zrem(key, f"{now}:{os.urandom(4).hex()}")
        ttl = await client.ttl(key)
        return False, current_count, max(ttl, 0)

    ttl = await client.ttl(key)
    return True, current_count, max(ttl, 0)


async def is_rate_limited(key: str, limit: int, window_seconds: int = 60) -> bool:
    """Quick rate limit check - returns True if limited"""
    allowed, _, _ = await check_rate_limit(key, limit, window_seconds)
    return not allowed


# ========== IP Blocklist Cache ==========

BLOCKLIST_KEY = "blocklist:cidrs"
BLOCKLIST_TTL = 300  # 5 minutes

async def cache_blocklist(cidrs: List[str]) -> None:
    """Cache active IP blocks in Redis"""
    client = get_redis()
    await client.set(BLOCKLIST_KEY, json.dumps(cidrs), ex=BLOCKLIST_TTL)


async def get_cached_blocklist() -> Optional[List[str]]:
    """Get cached IP blocklist"""
    client = get_redis()
    data = await client.get(BLOCKLIST_KEY)
    if data:
        try:
            return json.loads(data)
        except json.JSONDecodeError:
            return None
    return None


async def invalidate_blocklist_cache() -> None:
    """Invalidate blocklist cache"""
    client = get_redis()
    await client.delete(BLOCKLIST_KEY)


# ========== GeoIP Cache ==========

GEOIP_TTL = 604800  # 7 days

async def cache_geoip(ip: str, data: dict) -> None:
    """Cache GeoIP lookup result"""
    client = get_redis()
    await client.set(f"geoip:{ip}", json.dumps(data), ex=GEOIP_TTL)


async def get_cached_geoip(ip: str) -> Optional[dict]:
    """Get cached GeoIP data"""
    client = get_redis()
    data = await client.get(f"geoip:{ip}")
    if data:
        try:
            return json.loads(data)
        except json.JSONDecodeError:
            return None
    return None


# ========== Session Cache ==========

SESSION_TTL = 7200  # 2 hours

async def cache_session(session_id: str, data: dict) -> None:
    """Cache session data"""
    client = get_redis()
    await client.set(f"session:{session_id}", json.dumps(data), ex=SESSION_TTL)


async def get_cached_session(session_id: str) -> Optional[dict]:
    """Get cached session"""
    client = get_redis()
    data = await client.get(f"session:{session_id}")
    if data:
        try:
            return json.loads(data)
        except json.JSONDecodeError:
            return None
    return None


async def delete_session(session_id: str) -> None:
    """Delete cached session"""
    client = get_redis()
    await client.delete(f"session:{session_id}")


# ========== User Heartbeat (for DAU) ==========

HEARTBEAT_TTL = 90000  # 25 hours

async def update_user_heartbeat(user_id: str) -> None:
    """Update user's last seen timestamp for DAU calculation"""
    client = get_redis()
    await client.set(f"user:{user_id}:heartbeat", str(int(time.time())), ex=HEARTBEAT_TTL)


async def get_user_heartbeat(user_id: str) -> Optional[int]:
    """Get user's last heartbeat timestamp"""
    client = get_redis()
    val = await client.get(f"user:{user_id}:heartbeat")
    return int(val) if val else None


# ========== Threat Counter ==========

THREAT_TTL = 3600  # 1 hour

async def increment_threat_count(ip: str) -> int:
    """Increment threat count for IP"""
    return await incr_with_ttl(f"threat:{ip}:count", THREAT_TTL)


async def get_threat_count(ip: str) -> int:
    """Get threat count for IP"""
    return await get_int(f"threat:{ip}:count")


# ========== Analytics Aggregates ==========

async def increment_dau(date_str: str) -> int:
    """Increment daily active user count (using HyperLogLog)"""
    client = get_redis()
    return await client.pfadd(f"analytics:dau:{date_str}", "user")


async def get_dau_estimate(date_str: str) -> int:
    """Get estimated DAU count"""
    client = get_redis()
    return await client.pfcount(f"analytics:dau:{date_str}")


async def add_daily_tokens(user_id: str, date_str: str, tokens: int) -> int:
    """Add to daily token usage for user"""
    client = get_redis()
    key = f"analytics:tokens:{user_id}:{date_str}"
    return await client.incrby(key, tokens)


async def get_daily_tokens(user_id: str, date_str: str) -> int:
    """Get daily token usage for user"""
    return await get_int(f"analytics:tokens:{user_id}:{date_str}")


# ========== Admin Session ==========

ADMIN_SESSION_TTL = 28800  # 8 hours

async def create_admin_session(token: str, admin_id: str) -> None:
    """Create admin session"""
    client = get_redis()
    await client.set(f"admin:session:{token}", admin_id, ex=ADMIN_SESSION_TTL)


async def get_admin_session(token: str) -> Optional[str]:
    """Get admin ID from session token"""
    client = get_redis()
    return await client.get(f"admin:session:{token}")


async def delete_admin_session(token: str) -> None:
    """Delete admin session"""
    client = get_redis()
    await client.delete(f"admin:session:{token}")


import time  # noqa: E402
import os  # noqa: E402