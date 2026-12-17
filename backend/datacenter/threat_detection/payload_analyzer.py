"""Payload Analysis - Malformed JSON, Injection, Anomalies"""

import json
import re
from typing import Optional, Dict, Any, List
from datacenter.threat_detection.models import ThreatEvent, ThreatType, Severity


class PayloadAnalyzer:
    """Analyzes request payloads for threats"""

    # SQL injection patterns
    SQL_INJECTION_PATTERNS = [
        r"(\b(union|select|insert|update|delete|drop|create|alter|exec|execute)\b)",
        r"(--|#|/\*|\*/)",
        r"(\b(or|and)\b\s+\d+\s*=\s*\d+)",
        r"(\b(sleep|benchmark|waitfor)\b\s*\()",
    ]

    # NoSQL injection patterns
    NOSQL_INJECTION_PATTERNS = [
        r'(\$\w+\s*:\s*\$\w+)',
        r'(\b(where|gt|lt|gte|lte|ne|in|nin|all|elemMatch)\b)',
        r'(\$\w+\s*:\s*\{.*\})',
    ]

    # Command injection patterns
    CMD_INJECTION_PATTERNS = [
        r"(;|\||\&\&|\|\|)\s*(ls|cat|whoami|id|pwd|uname|ps|netstat|ifconfig|ipconfig)",
        r"(`|\$\().*(`|\))",
        r"(\b(rm|mv|cp|chmod|chown|kill|wget|curl|nc|netcat|bash|sh|python|perl|ruby)\b)",
    ]

    # Path traversal
    PATH_TRAVERSAL_PATTERNS = [
        r"(\.\./|\.\.\\)",
        r"(%2e%2e%2f|%2e%2e%5c)",
        r"(\.\.%2f|\.\.%5c)",
    ]

    # XSS patterns
    XSS_PATTERNS = [
        r"(<script|</script>)",
        r"(javascript:|vbscript:|onload=|onerror=|onclick=)",
        r"(<iframe|<img|<svg|<body|<input)",
        r"(alert\(|prompt\(|confirm\()",
    ]

    # Suspicious payload sizes
    MAX_PAYLOAD_SIZE = 1024 * 1024  # 1MB
    MAX_JSON_DEPTH = 50
    MAX_JSON_KEYS = 1000

    def __init__(self):
        self._compile_patterns()

    def _compile_patterns(self):
        """Pre-compile regex patterns"""
        self.sql_patterns = [re.compile(p, re.IGNORECASE) for p in self.SQL_INJECTION_PATTERNS]
        self.nosql_patterns = [re.compile(p, re.IGNORECASE) for p in self.NOSQL_INJECTION_PATTERNS]
        self.cmd_patterns = [re.compile(p, re.IGNORECASE) for p in self.CMD_INJECTION_PATTERNS]
        self.path_patterns = [re.compile(p, re.IGNORECASE) for p in self.PATH_TRAVERSAL_PATTERNS]
        self.xss_patterns = [re.compile(p, re.IGNORECASE) for p in self.XSS_PATTERNS]

    def analyze(self, payload: Optional[Dict[str, Any]], endpoint: str, method: str) -> List[ThreatEvent]:
        """Analyze payload for threats"""
        threats = []

        if payload is None:
            return threats

        # Check payload size
        payload_str = json.dumps(payload)
        if len(payload_str) > self.MAX_PAYLOAD_SIZE:
            threats.append(ThreatEvent(
                client_ip="",  # Filled by caller
                threat_type=ThreatType.MALFORMED_PAYLOAD,
                severity=Severity.MEDIUM,
                confidence=0.8,
                endpoint=endpoint,
                method=method,
                metadata={"reason": "payload_too_large", "size": len(payload_str)},
            ))

        # Check JSON depth
        depth = self._calculate_json_depth(payload)
        if depth > self.MAX_JSON_DEPTH:
            threats.append(ThreatEvent(
                client_ip="",
                threat_type=ThreatType.MALFORMED_PAYLOAD,
                severity=Severity.MEDIUM,
                confidence=0.7,
                endpoint=endpoint,
                method=method,
                metadata={"reason": "excessive_json_depth", "depth": depth},
            ))

        # Check key count
        key_count = self._count_json_keys(payload)
        if key_count > self.MAX_JSON_KEYS:
            threats.append(ThreatEvent(
                client_ip="",
                threat_type=ThreatType.MALFORMED_PAYLOAD,
                severity=Severity.MEDIUM,
                confidence=0.7,
                endpoint=endpoint,
                method=method,
                metadata={"reason": "excessive_keys", "count": key_count},
            ))

        # Scan for injection patterns in string values
        injection_threats = self._scan_for_injections(payload_str, endpoint, method)
        threats.extend(injection_threats)

        # Scan for specific endpoint payloads
        endpoint_threats = self._check_endpoint_specific(payload, endpoint, method)
        threats.extend(endpoint_threats)

        return threats

    def _calculate_json_depth(self, obj: Any, current_depth: int = 0) -> int:
        """Calculate max depth of JSON object"""
        if isinstance(obj, dict):
            if not obj:
                return current_depth
            return max(
                self._calculate_json_depth(v, current_depth + 1)
                for v in obj.values()
            )
        elif isinstance(obj, list):
            if not obj:
                return current_depth
            return max(
                self._calculate_json_depth(v, current_depth + 1)
                for v in obj
            )
        return current_depth

    def _count_json_keys(self, obj: Any) -> int:
        """Count total keys in JSON object"""
        if isinstance(obj, dict):
            return len(obj) + sum(self._count_json_keys(v) for v in obj.values())
        elif isinstance(obj, list):
            return sum(self._count_json_keys(v) for v in obj)
        return 0

    def _scan_for_injections(self, payload_str: str, endpoint: str, method: str) -> List[ThreatEvent]:
        """Scan payload string for injection patterns"""
        threats = []

        # Check SQL injection
        for pattern in self.sql_patterns:
            if pattern.search(payload_str):
                threats.append(ThreatEvent(
                    client_ip="",
                    threat_type=ThreatType.PAYLOAD_INJECTION,
                    severity=Severity.HIGH,
                    confidence=0.85,
                    endpoint=endpoint,
                    method=method,
                    metadata={"injection_type": "sql", "pattern": pattern.pattern},
                ))
                break  # One per category

        # Check NoSQL injection
        for pattern in self.nosql_patterns:
            if pattern.search(payload_str):
                threats.append(ThreatEvent(
                    client_ip="",
                    threat_type=ThreatType.PAYLOAD_INJECTION,
                    severity=Severity.HIGH,
                    confidence=0.8,
                    endpoint=endpoint,
                    method=method,
                    metadata={"injection_type": "nosql", "pattern": pattern.pattern},
                ))
                break

        # Check command injection
        for pattern in self.cmd_patterns:
            if pattern.search(payload_str):
                threats.append(ThreatEvent(
                    client_ip="",
                    threat_type=ThreatType.PAYLOAD_INJECTION,
                    severity=Severity.CRITICAL,
                    confidence=0.9,
                    endpoint=endpoint,
                    method=method,
                    metadata={"injection_type": "command", "pattern": pattern.pattern},
                ))
                break

        # Check path traversal
        for pattern in self.path_patterns:
            if pattern.search(payload_str):
                threats.append(ThreatEvent(
                    client_ip="",
                    threat_type=ThreatType.PAYLOAD_INJECTION,
                    severity=Severity.HIGH,
                    confidence=0.85,
                    endpoint=endpoint,
                    method=method,
                    metadata={"injection_type": "path_traversal", "pattern": pattern.pattern},
                ))
                break

        # Check XSS
        for pattern in self.xss_patterns:
            if pattern.search(payload_str):
                threats.append(ThreatEvent(
                    client_ip="",
                    threat_type=ThreatType.PAYLOAD_INJECTION,
                    severity=Severity.HIGH,
                    confidence=0.8,
                    endpoint=endpoint,
                    method=method,
                    metadata={"injection_type": "xss", "pattern": pattern.pattern},
                ))
                break

        return threats

    def _check_endpoint_specific(self, payload: Dict[str, Any], endpoint: str, method: str) -> List[ThreatEvent]:
        """Check endpoint-specific payload requirements"""
        threats = []

        if endpoint == "/chat" and method == "POST":
            # Validate chat request structure
            required_fields = ["message"]
            for field in required_fields:
                if field not in payload:
                    threats.append(ThreatEvent(
                        client_ip="",
                        threat_type=ThreatType.MALFORMED_PAYLOAD,
                        severity=Severity.MEDIUM,
                        confidence=0.7,
                        endpoint=endpoint,
                        method=method,
                        metadata={"reason": f"missing_required_field_{field}"},
                    ))

            # Validate message field
            if "message" in payload:
                msg = payload["message"]
                if not isinstance(msg, str):
                    threats.append(ThreatEvent(
                        client_ip="",
                        threat_type=ThreatType.MALFORMED_PAYLOAD,
                        severity=Severity.MEDIUM,
                        confidence=0.8,
                        endpoint=endpoint,
                        method=method,
                        metadata={"reason": "message_not_string"},
                    ))
                elif len(msg) > 5000:
                    threats.append(ThreatEvent(
                        client_ip="",
                        threat_type=ThreatType.MALFORMED_PAYLOAD,
                        severity=Severity.MEDIUM,
                        confidence=0.7,
                        endpoint=endpoint,
                        method=method,
                        metadata={"reason": "message_too_long", "length": len(msg)},
                    ))

        return threats