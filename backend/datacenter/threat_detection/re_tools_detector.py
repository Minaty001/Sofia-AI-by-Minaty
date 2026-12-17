"""Reverse Engineering Tools Detection - Frida, Xposed, Magisk, etc."""

import re
from typing import Dict, List
from datacenter.threat_detection.models import (
    ThreatEvent, ThreatType, Severity, RE_TOOL_SIGNATURES
)


class REToolsDetector:
    """Detects reverse engineering tools and frameworks"""

    def __init__(self):
        self._compile_signatures()

    def _compile_signatures(self):
        """Pre-compile all regex signatures"""
        self.signatures = {}
        for tool, patterns in RE_TOOL_SIGNATURES.items():
            self.signatures[tool] = [re.compile(p, re.IGNORECASE) for p in patterns]

    def detect(self, headers: Dict[str, str], user_agent: str, payload: Optional[Dict] = None,
               endpoint: str = "", method: str = "", client_ip: str = "") -> List[ThreatEvent]:
        """Detect RE tools from headers, UA, and payload"""
        threats = []

        # Check headers for RE tool signatures
        header_threats = self._check_headers(headers, endpoint, method, client_ip)
        threats.extend(header_threats)

        # Check User-Agent
        ua_threats = self._check_user_agent(user_agent, endpoint, method, client_ip)
        threats.extend(ua_threats)

        # Check payload for RE tool artifacts
        if payload:
            payload_threats = self._check_payload(payload, endpoint, method, client_ip)
            threats.extend(payload_threats)

        return threats

    def _check_headers(self, headers: Dict[str, str], endpoint: str, method: str, client_ip: str) -> List[ThreatEvent]:
        """Check headers for RE tool signatures"""
        threats = []
        headers_lower = {k.lower(): v for k, v in headers.items()}

        # Specific headers that indicate RE tools
        re_headers = {
            "x-frida-version": "frida",
            "x-posed-version": "xposed",
            "x-magisk-version": "magisk",
            "x-objection": "objection",
            "x-substrate": "substrate",
        }

        for header, tool in re_headers.items():
            if header in headers_lower:
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=self._get_threat_type(tool),
                    severity=Severity.CRITICAL,
                    confidence=0.99,
                    endpoint=endpoint,
                    method=method,
                    metadata={
                        "tool": tool,
                        "header": header,
                        "value": headers_lower[header][:100],
                    },
                ))

        # Check all headers for signatures
        for header_name, header_value in headers.items():
            for tool, patterns in self.signatures.items():
                for pattern in patterns:
                    if pattern.search(header_value):
                        threats.append(ThreatEvent(
                            client_ip=client_ip,
                            threat_type=self._get_threat_type(tool),
                            severity=Severity.CRITICAL if tool in ("frida", "xposed") else Severity.HIGH,
                            confidence=0.95 if tool in ("frida", "xposed") else 0.9,
                            endpoint=endpoint,
                            method=method,
                            metadata={
                                "tool": tool,
                                "header": header_name,
                                "matched": pattern.pattern,
                            },
                        ))
                        break  # One match per tool per header

        return threats

    def _check_user_agent(self, user_agent: str, endpoint: str, method: str, client_ip: str) -> List[ThreatEvent]:
        """Check User-Agent for RE tool signatures"""
        threats = []

        if not user_agent:
            return threats

        for tool, patterns in self.signatures.items():
            for pattern in patterns:
                if pattern.search(user_agent):
                    threats.append(ThreatEvent(
                        client_ip=client_ip,
                        threat_type=self._get_threat_type(tool),
                        severity=Severity.CRITICAL if tool in ("frida", "xposed") else Severity.HIGH,
                        confidence=0.95 if tool in ("frida", "xposed") else 0.9,
                        endpoint=endpoint,
                        method=method,
                        metadata={
                            "tool": tool,
                            "source": "user_agent",
                            "matched": pattern.pattern,
                            "user_agent": user_agent[:200],
                        },
                    ))
                    break  # One match per tool

        return threats

    def _check_payload(self, payload: Dict, endpoint: str, method: str, client_ip: str) -> List[ThreatEvent]:
        """Check payload for RE tool artifacts"""
        threats = []

        # Convert payload to string for searching
        import json
        payload_str = json.dumps(payload).lower()

        # Frida-specific payload patterns
        frida_patterns = [
            r"frida\.rpc",
            r"frida\.inject",
            r"frida\.spawn",
            r"frida\.attach",
            r"frida\.enumerate",
            r"send\(|recv\(",
            r"Interceptor\.attach",
            r"Module\.enumerate",
            r"Process\.enumerate",
        ]

        for pattern in frida_patterns:
            if re.search(pattern, payload_str, re.IGNORECASE):
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.RE_TOOLS_FRIDA,
                    severity=Severity.CRITICAL,
                    confidence=0.98,
                    endpoint=endpoint,
                    method=method,
                    metadata={"pattern": pattern, "source": "payload"},
                ))
                break

        # Xposed patterns
        xposed_patterns = [
            r"xposed\.",
            r"de\.robv\.android\.xposed",
            r"XposedBridge",
            r"XposedHelpers",
            r"findAndHookMethod",
        ]

        for pattern in xposed_patterns:
            if re.search(pattern, payload_str, re.IGNORECASE):
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.RE_TOOLS_XPOSED,
                    severity=Severity.CRITICAL,
                    confidence=0.95,
                    endpoint=endpoint,
                    method=method,
                    metadata={"pattern": pattern, "source": "payload"},
                ))
                break

        return threats

    def _get_threat_type(self, tool: str) -> ThreatType:
        """Map tool name to threat type"""
        mapping = {
            "frida": ThreatType.RE_TOOLS_FRIDA,
            "xposed": ThreatType.RE_TOOLS_XPOSED,
            "magisk": ThreatType.RE_TOOLS_MAGISK,
            "objection": ThreatType.RE_TOOLS_FRIDA,  # Objection uses Frida
            "substrate": ThreatType.RE_TOOLS_XPOSED,  # Similar category
        }
        return mapping.get(tool, ThreatType.RE_TOOLS_FRIDA)