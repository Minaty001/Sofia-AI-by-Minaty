"""Threat Detection Models"""

from datetime import datetime
from typing import Optional, Dict, Any, List
from uuid import UUID
from pydantic import BaseModel, Field
from enum import Enum


class ThreatType(str, Enum):
    PROXY_VPN_TOR = "proxy_vpn_tor"
    MALFORMED_PAYLOAD = "malformed_payload"
    RAPID_SEQUENTIAL = "rapid_sequential"
    MISSING_HEADERS = "missing_headers"
    ALTERED_HEADERS = "altered_headers"
    DEBUG_ENDPOINT = "debug_endpoint"
    RE_TOOLS_FRIDA = "re_tools_frida"
    RE_TOOLS_XPOSED = "re_tools_xposed"
    RE_TOOLS_MAGISK = "re_tools_magisk"
    APK_SIG_FAIL = "apk_sig_fail"
    RATE_ANOMALY = "rate_anomaly"
    SUSPICIOUS_USER_AGENT = "suspicious_user_agent"
    PAYLOAD_INJECTION = "payload_injection"


class Severity(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class ThreatEvent(BaseModel):
    """Internal threat event for processing"""
    client_ip: str
    user_agent: Optional[str] = None
    headers: Dict[str, str] = Field(default_factory=dict)
    payload: Optional[Dict[str, Any]] = None
    endpoint: str
    method: str
    threat_type: ThreatType
    severity: Severity = Severity.MEDIUM
    confidence: float = Field(default=0.5, ge=0.0, le=1.0)
    metadata: Dict[str, Any] = Field(default_factory=dict)
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class DetectionResult(BaseModel):
    """Result of threat detection"""
    threats_detected: List[ThreatEvent] = Field(default_factory=list)
    should_block: bool = False
    block_reason: Optional[str] = None
    auto_block_rule: Optional[str] = None
    risk_score: float = Field(default=0.0, ge=0.0, le=100.0)


class GeoIPData(BaseModel):
    """GeoIP lookup result"""
    country: Optional[str] = None
    country_name: Optional[str] = None
    city: Optional[str] = None
    region: Optional[str] = None
    isp: Optional[str] = None
    asn: Optional[int] = None
    asn_name: Optional[str] = None
    is_proxy: bool = False
    is_vpn: bool = False
    is_tor: bool = False
    is_hosting: bool = False
    latitude: Optional[float] = None
    longitude: Optional[float] = None


class APKSignature(BaseModel):
    """APK signature verification"""
    package_name: str
    version_code: int
    version_name: str
    signature_hash: str
    is_valid: bool
    known_hashes: List[str] = Field(default_factory=list)


class RateLimitInfo(BaseModel):
    """Rate limit information"""
    identifier: str
    endpoint: str
    current_count: int
    limit: int
    window_seconds: int
    is_limited: bool
    reset_at: Optional[datetime] = None


# Known reverse engineering tool signatures
RE_TOOL_SIGNATURES = {
    "frida": [
        "frida", "frida-server", "frida-agent", "gum-js-loop",
        "x-frida-version", "frida-inject",
    ],
    "xposed": [
        "xposed", "edxposed", "lsposed", "sandhook",
        "xposedbridge", "xposedhelpers",
    ],
    "magisk": [
        "magisk", "zygisk", "magiskhide", "magiskmanager",
    ],
    "objection": [
        "objection", "objection-agent",
    ],
    "substrate": [
        "substrate", "cydia substrate",
    ],
    "drozer": [
        "drozer", "mwr.dz",
    ],
}

# Known debug/internal endpoints that should not be accessed
DEBUG_ENDPOINTS = {
    "/debug", "/actuator", "/metrics", "/healthz", "/readyz",
    "/internal", "/admin", "/management", "/prometheus",
    "/swagger", "/openapi", "/docs", "/redoc",
    "/api-docs", "/v2/api-docs", "/v3/api-docs",
    "/graphql", "/graphiql", "/playground",
    "/_health", "/_status", "/_debug",
}

# Required headers for legitimate requests
REQUIRED_HEADERS = {
    "user-agent": "User-Agent",
    "x-app-version": "X-App-Version",
    "x-device-id": "X-Device-ID",
    "x-platform": "X-Platform",
}

# Optional but recommended headers
RECOMMENDED_HEADERS = {
    "x-apk-signature": "X-APK-Signature",
    "x-apk-version-code": "X-APK-Version-Code",
    "x-apk-package-name": "X-APK-Package-Name",
}