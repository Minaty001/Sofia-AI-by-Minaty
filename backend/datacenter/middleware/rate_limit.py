"""Rate Limiting Middleware - Redis-based"""

from typing import Callable, Optional, Dict
from fastapi import Request, Response, HTTPException
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

from datacenter.redis_client import is_rate_limited, check_rate_limit


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Rate limiting middleware with configurable limits"""

    def __init__(
        self,
        app,
        default_limit: int = 100,
        default_window: int = 60,
        endpoint_limits: Optional[Dict[str, tuple]] = None,
        excluded_paths: Optional[set] = None,
    ):
        super().__init__(app)
        self.default_limit = default_limit
        self.default_window = default_window
        self.endpoint_limits = endpoint_limits or {}
        self.excluded_paths = excluded_paths or {"/health", "/version"}

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        # Skip excluded paths
        if request.url.path in self.excluded_paths:
            return await call_next(request)

        client_ip = self._get_client_ip(request)

        # Get limit for this endpoint
        limit_config = self.endpoint_limits.get(request.url.path, (self.default_limit, self.default_window))
        limit, window = limit_config

        # Check global IP rate limit
        global_key = f"ratelimit:ip:{client_ip}:global"
        allowed, count, ttl = await check_rate_limit(global_key, limit, window)

        if not allowed:
            return JSONResponse(
                status_code=429,
                content={
                    "detail": "Rate limit exceeded",
                    "retry_after": ttl,
                },
                headers={
                    "Retry-After": str(ttl),
                    "X-RateLimit-Limit": str(limit),
                    "X-RateLimit-Remaining": "0",
                    "X-RateLimit-Reset": str(ttl),
                },
            )

        # Check endpoint-specific rate limit
        endpoint_key = f"ratelimit:ip:{client_ip}:{request.url.path.replace('/', '_')}"
        endpoint_limit = limit  # Could be different per endpoint
        allowed, count, ttl = await check_rate_limit(endpoint_key, endpoint_limit, window)

        if not allowed:
            return JSONResponse(
                status_code=429,
                content={
                    "detail": f"Rate limit exceeded for {request.url.path}",
                    "retry_after": ttl,
                },
                headers={
                    "Retry-After": str(ttl),
                    "X-RateLimit-Limit": str(endpoint_limit),
                    "X-RateLimit-Remaining": "0",
                    "X-RateLimit-Reset": str(ttl),
                },
            )

        # Process request
        response = await call_next(request)

        # Add rate limit headers
        response.headers["X-RateLimit-Limit"] = str(limit)
        response.headers["X-RateLimit-Remaining"] = str(max(0, limit - count))
        response.headers["X-RateLimit-Reset"] = str(ttl)

        return response

    def _get_client_ip(self, request: Request) -> str:
        """Extract real client IP"""
        forwarded = request.headers.get("x-forwarded-for")
        if forwarded:
            return forwarded.split(",")[0].strip()

        real_ip = request.headers.get("x-real-ip")
        if real_ip:
            return real_ip

        if request.client:
            return request.client.host

        return "unknown"


# Default endpoint-specific limits
DEFAULT_ENDPOINT_LIMITS = {
    "/chat": (30, 60),           # 30 requests/minute for chat
    "/api/v1/analytics/feature": (60, 60),  # 60/min for feature events
    "/api/v1/analytics/tokens": (60, 60),   # 60/min for token logging
    "/api/v1/analytics/session/start": (10, 60),  # 10/min for session start
    "/api/v1/analytics/install": (5, 60),     # 5/min for install
    "/api/v1/admin/auth/login": (5, 300),     # 5 per 5 minutes for login
}