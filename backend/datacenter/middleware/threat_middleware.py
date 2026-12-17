"""Threat Detection Middleware - FastAPI Integration"""

import time
import json
from typing import Callable, Optional
from uuid import UUID

from fastapi import Request, Response, HTTPException
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

from datacenter.threat_detection.detector import analyze_request
from datacenter.threat_detection.models import ThreatEvent
from datacenter.analytics.service import ThreatService
from datacenter.admin.auto_block import AutoBlockEngine
from datacenter.database import get_db_session
from datacenter.redis_client import is_ip_blocked


# Paths to skip threat detection
SKIP_PATHS = {
    "/health", "/version", "/favicon.ico",
    "/api/v1/analytics/install",  # Public install endpoint
    "/docs", "/redoc", "/openapi.json",
}


class ThreatDetectionMiddleware(BaseHTTPMiddleware):
    """Middleware for threat detection on all requests"""

    def __init__(self, app, excluded_paths: Optional[set] = None):
        super().__init__(app)
        self.excluded_paths = excluded_paths or SKIP_PATHS

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        # Skip excluded paths
        if request.url.path in self.excluded_paths:
            return await call_next(request)

        # Skip if path starts with excluded prefix
        for prefix in self.excluded_paths:
            if request.url.path.startswith(prefix.rstrip("*")):
                return await call_next(request)

        start_time = time.time()
        client_ip = self._get_client_ip(request)

        # Check if IP is already blocked (fast Redis check)
        if await is_ip_blocked(client_ip):
            return JSONResponse(
                status_code=403,
                content={"detail": "Access denied: IP blocked"},
                headers={"X-Blocked": "true"},
            )

        # Extract payload for POST/PUT/PATCH
        payload = None
        if request.method in ("POST", "PUT", "PATCH"):
            try:
                body = await request.body()
                if body:
                    payload = json.loads(body)
            except json.JSONDecodeError:
                # Malformed JSON - will be caught by payload analyzer
                pass

        # Get user_id from headers (set by auth middleware)
        user_id = request.headers.get("x-user-id")
        if user_id:
            try:
                UUID(user_id)
            except ValueError:
                user_id = None

        # Run threat detection
        try:
            result = await analyze_request(
                request_headers=dict(request.headers),
                client_ip=client_ip,
                endpoint=request.url.path,
                method=request.method,
                payload=payload,
                user_id=user_id,
                user_agent=request.headers.get("user-agent"),
            )
        except Exception as e:
            # Log error but don't block on detection failure
            import logging
            logging.error(f"Threat detection error: {e}")
            result = None

        # If threats detected, log them
        if result and result.threats_detected:
            await self._log_threats(result.threats_detected, client_ip, request)

            # Check if should block
            if result.should_block:
                return JSONResponse(
                    status_code=403,
                    content={
                        "detail": "Access denied: Security threat detected",
                        "reason": result.block_reason,
                    },
                    headers={"X-Blocked": "true", "X-Block-Reason": result.block_reason or ""},
                )

        # Process request
        response = await call_next(request)

        # Add threat detection headers
        if result:
            response.headers["X-Threat-Score"] = str(int(result.risk_score))
            response.headers["X-Threat-Count"] = str(len(result.threats_detected))

        # Add timing header
        response.headers["X-Response-Time"] = f"{(time.time() - start_time) * 1000:.1f}ms"

        return response

    def _get_client_ip(self, request: Request) -> str:
        """Extract real client IP from request"""
        # Check X-Forwarded-For
        forwarded = request.headers.get("x-forwarded-for")
        if forwarded:
            return forwarded.split(",")[0].strip()

        # Check X-Real-IP
        real_ip = request.headers.get("x-real-ip")
        if real_ip:
            return real_ip

        # Fallback to client host
        if request.client:
            return request.client.host

        return "unknown"

    async def _log_threats(
        self,
        threats: list[ThreatEvent],
        client_ip: str,
        request: Request,
    ):
        """Log threats to database"""
        try:
            async with get_db_session() as db:
                threat_service = ThreatService(db)
                for threat in threats:
                    await threat_service.log_threat(
                        client_ip=threat.client_ip or client_ip,
                        user_agent=request.headers.get("user-agent"),
                        headers=dict(request.headers),
                        payload=None,  # Don't log full payload for privacy
                        endpoint=request.url.path,
                        method=request.method,
                        threat_type=threat.threat_type,
                        severity=threat.severity,
                        confidence=threat.confidence,
                        geo_data={
                            "country": threat.geo_country,
                            "city": threat.geo_city,
                            "asn": threat.asn,
                            "isp": threat.isp,
                        },
                        metadata=threat.metadata,
                    )
        except Exception as e:
            import logging
            logging.error(f"Failed to log threat: {e}")