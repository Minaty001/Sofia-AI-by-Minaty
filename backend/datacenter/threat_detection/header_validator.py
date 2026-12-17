"""Header Validation - Missing, Altered, Spoofed Headers"""

import re
from typing import Dict, List, Optional
from datacenter.threat_detection.models import (
    ThreatEvent, ThreatType, Severity,
    REQUIRED_HEADERS, RECOMMENDED_HEADERS, DEBUG_ENDPOINTS
)


class HeaderValidator:
    """Validates request headers for threats"""

    # Suspicious User-Agent patterns
    SUSPICIOUS_UA_PATTERNS = [
        r"(python|requests|urllib|httpx|aiohttp|curl|wget|postman|insomnia|httpie)",
        r"(bot|crawler|spider|scraper|scanner|audit|security|pentest)",
        r"(nmap|masscan|zmap|nikto|sqlmap|dirb|gobuster|ffuf)",
        r"(^$|^-$|^unknown$|^test$)",  # Empty or generic
    ]

    # Known good User-Agent prefixes for the app
    APP_UA_PREFIXES = [
        "Sofia/",
        "okhttp/",
        "Dalvik/",
        "Mozilla/",
    ]

    def __init__(self):
        self.suspicious_patterns = [re.compile(p, re.IGNORECASE) for p in self.SUSPICIOUS_UA_PATTERNS]

    def validate(self, headers: Dict[str, str], endpoint: str, method: str, client_ip: str) -> List[ThreatEvent]:
        """Validate all headers"""
        threats = []
        headers_lower = {k.lower(): v for k, v in headers.items()}

        # Check for debug endpoint access
        if endpoint in DEBUG_ENDPOINTS or any(endpoint.startswith(d) for d in DEBUG_ENDPOINTS if d.endswith("*")):
            threats.append(ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.DEBUG_ENDPOINT,
                severity=Severity.CRITICAL,
                confidence=0.95,
                endpoint=endpoint,
                method=method,
                metadata={"reason": "debug_endpoint_access", "endpoint": endpoint},
            ))

        # Check required headers
        missing_required = []
        for header_key, header_name in REQUIRED_HEADERS.items():
            if header_key not in headers_lower:
                missing_required.append(header_name)

        if missing_required:
            threats.append(ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.MISSING_HEADERS,
                severity=Severity.MEDIUM,
                confidence=0.7,
                endpoint=endpoint,
                method=method,
                metadata={"missing_headers": missing_required},
            ))

        # Validate User-Agent
        ua_threats = self._validate_user_agent(headers_lower, endpoint, method, client_ip)
        threats.extend(ua_threats)

        # Check for header spoofing
        spoof_threats = self._check_spoofed_headers(headers_lower, endpoint, method, client_ip)
        threats.extend(spoof_threats)

        # Check for header injection
        injection_threats = self._check_header_injection(headers, endpoint, method, client_ip)
        threats.extend(injection_threats)

        return threats

    def _validate_user_agent(
        self,
        headers: Dict[str, str],
        endpoint: str,
        method: str,
        client_ip: str
    ) -> List[ThreatEvent]:
        """Validate User-Agent header"""
        threats = []
        ua = headers.get("user-agent", "")

        if not ua:
            threats.append(ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.MISSING_HEADERS,
                severity=Severity.MEDIUM,
                confidence=0.8,
                endpoint=endpoint,
                method=method,
                metadata={"missing_header": "User-Agent"},
            ))
            return threats

        # Check for suspicious patterns
        for pattern in self.suspicious_patterns:
            if pattern.search(ua):
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.SUSPICIOUS_USER_AGENT,
                    severity=Severity.HIGH,
                    confidence=0.85,
                    endpoint=endpoint,
                    method=method,
                    metadata={"user_agent": ua[:200], "matched_pattern": pattern.pattern},
                ))
                break

        # Check if it's a known app User-Agent
        is_app_ua = any(ua.startswith(prefix) for prefix in self.APP_UA_PREFIXES)
        if not is_app_ua and "android" not in ua.lower() and "ios" not in ua.lower():
            # Not necessarily malicious, but flag for review
            threats.append(ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.SUSPICIOUS_USER_AGENT,
                severity=Severity.LOW,
                confidence=0.4,
                endpoint=endpoint,
                method=method,
                metadata={"user_agent": ua[:200], "reason": "unknown_ua"},
            ))

        return threats

    def _check_spoofed_headers(
        self,
        headers: Dict[str, str],
        endpoint: str,
        method: str,
        client_ip: str
    ) -> List[ThreatEvent]:
        """Check for spoofed/altered headers"""
        threats = []

        # Check X-Forwarded-For consistency
        xff = headers.get("x-forwarded-for")
        xri = headers.get("x-real-ip")

        if xff and xri:
            # X-Forwarded-For should contain the real IP
            first_ip = xff.split(",")[0].strip()
            if first_ip != xri and first_ip != client_ip:
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.ALTERED_HEADERS,
                    severity=Severity.HIGH,
                    confidence=0.8,
                    endpoint=endpoint,
                    method=method,
                    metadata={
                        "reason": "xff_xri_mismatch",
                        "x_forwarded_for": xff,
                        "x_real_ip": xri,
                        "client_ip": client_ip,
                    },
                ))

        # Check for duplicate headers (header injection)
        # This is hard to detect from dict, but we can check for suspicious values
        for key, value in headers.items():
            if "\n" in value or "\r" in value or "\x00" in value:
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.ALTERED_HEADERS,
                    severity=Severity.HIGH,
                    confidence=0.9,
                    endpoint=endpoint,
                    method=method,
                    metadata={"reason": "header_injection", "header": key},
                ))

        return threats

    def _check_header_injection(
        self,
        headers: Dict[str, str],
        endpoint: str,
        method: str,
        client_ip: str
    ) -> List[ThreatEvent]:
        """Check for HTTP header injection attempts"""
        threats = []

        injection_chars = ["\n", "\r", "\x00", "\x0a", "\x0d"]

        for key, value in headers.items():
            for char in injection_chars:
                if char in value:
                    threats.append(ThreatEvent(
                        client_ip=client_ip,
                        threat_type=ThreatType.ALTERED_HEADERS,
                        severity=Severity.CRITICAL,
                        confidence=0.95,
                        endpoint=endpoint,
                        method=method,
                        metadata={
                            "reason": "header_injection",
                            "header": key,
                            "injected_char": repr(char),
                        },
                    ))
                    break

        return threats