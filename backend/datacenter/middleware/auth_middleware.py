"""Authentication Middleware - API Key & JWT Validation"""

from typing import Callable, Optional
from uuid import UUID

from fastapi import Request, Response, HTTPException, Depends, Header
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

from datacenter.redis_client import get_redis
from datacenter.admin.auth import validate_admin_token
from datacenter.database import get_db_session
from datacenter.models import APIKey


# API Key authentication (for analytics ingestion)
async def get_api_key(
    x_api_key: Optional[str] = Header(None, alias="X-API-Key"),
    authorization: Optional[str] = Header(None, alias="Authorization"),
) -> dict:
    """Validate API key from header"""
    api_key = None

    # Check X-API-Key header
    if x_api_key:
        api_key = x_api_key.strip()

    # Check Authorization: Bearer <key>
    elif authorization and authorization.startswith("Bearer "):
        api_key = authorization[7:].strip()

    if not api_key:
        raise HTTPException(status_code=401, detail="Missing API key")

    # Validate API key
    return await _validate_api_key(api_key)


async def _validate_api_key(api_key: str) -> dict:
    """Validate API key against database"""
    async with get_db_session() as db:
        from sqlalchemy import select

        # Hash the provided key to compare
        import hashlib
        key_hash = hashlib.sha256(api_key.encode()).hexdigest()
        key_prefix = api_key[:8] if len(api_key) >= 8 else api_key

        stmt = select(APIKey).where(
            APIKey.key_prefix == key_prefix,
            APIKey.is_active == True,
        )
        result = await db.execute(stmt)
        api_key_obj = result.scalar_one_or_none()

        if not api_key_obj:
            raise HTTPException(status_code=401, detail="Invalid API key")

        # Verify hash
        if api_key_obj.key_hash != key_hash:
            raise HTTPException(status_code=401, detail="Invalid API key")

        # Update last used
        from datetime import datetime
        api_key_obj.last_used_at = datetime.utcnow()
        await db.commit()

        return {
            "key_id": str(api_key_obj.id),
            "scopes": api_key_obj.scopes,
            "rate_limit": api_key_obj.rate_limit,
        }


# Admin JWT authentication
async def verify_admin_token(
    authorization: Optional[str] = Header(None, alias="Authorization"),
) -> dict:
    """Validate admin JWT token"""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")

    token = authorization[7:].strip()
    payload = await validate_admin_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    return payload


# Optional: Get current user from session token (for analytics endpoints)
async def get_current_user_id(
    request: Request,
) -> Optional[UUID]:
    """Extract user ID from request (for analytics)"""
    # Check headers
    user_id = request.headers.get("x-user-id")
    if user_id:
        try:
            return UUID(user_id)
        except ValueError:
            pass

    # Check session token
    session_token = request.headers.get("x-session-token")
    if session_token:
        redis = get_redis()
        session_data = await redis.get(f"session:{session_token}")
        if session_data:
            import json
            try:
                data = json.loads(session_data)
                return UUID(data.get("user_id"))
            except (json.JSONDecodeError, ValueError):
                pass

    return None


class AuthMiddleware(BaseHTTPMiddleware):
    """Middleware to add user context to request state"""

    def __init__(self, app):
        super().__init__(app)

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        # Add user_id to request state if available
        user_id = await get_current_user_id(request)
        if user_id:
            request.state.user_id = user_id

        return await call_next(request)