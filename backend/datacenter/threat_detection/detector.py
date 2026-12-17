"""Threat Detection Orchestrator - Main Entry Point"""

import os
from typing import Dict, List, Optional
from datacenter.threat_detection.models import (
    ThreatEvent, DetectionResult, ThreatType, Severity
)
from datacenter.threat_detection.proxy_detector import ProxyDetector
from datacenter.threat_detection.payload_analyzer import PayloadAnalyzer
from datacenter.threat_detection.header_validator import HeaderValidator
from datacenter.threat_detection.re_tools_detector import REToolsDetector
from datacenter.threat_detection.apk_verifier import APKVerifier
from datacenter.threat_detection.rate_analyzer import RateAnalyzer
from datacenter.threat_detection.geoip import lookup_geoip
from datacenter.analytics.service import ThreatService, AutoBlockEngine
from datacenter.redis_client import is_ip_blocked
from datacenter.database import get_db_session


class ThreatDetector:
    """Main threat detection orchestrator"""

    def __init__(self):
        self.proxy_detector = ProxyDetector()
        self.payload_analyzer = PayloadAnalyzer()
        self.header_validator = HeaderValidator()
        self.re_tools_detector = REToolsDetector()
        self.apk_verifier = APKVerifier()
        self.rate_analyzer = RateAnalyzer()
        self.enabled = os.getenv("THREAT_DETECTION_ENABLED", "true").lower() == "true"

    async def analyze(
        self,
        request_headers: Dict[str, str],
        client_ip: str,
        endpoint: str,
        method: str,
        payload: Optional[Dict] = None,
        user_id: Optional[str] = None,
        user_agent: Optional[str] = None,
    ) -> DetectionResult:
        """Run all threat detection modules"""
        if not self.enabled:
            return DetectionResult()

        result = DetectionResult()
        all_threats = []

        # Get User-Agent
        ua = user_agent or request_headers.get("user-agent", "")

        # 1. Check if IP is already blocked
        blocked = await is_ip_blocked(client_ip)
        if blocked:
            result.should_block = True
            result.block_reason = "IP already blocked"
            return result

        # 2. Proxy/VPN/Tor detection
        geo_data = await lookup_geoip(client_ip)
        proxy_threats = self.proxy_detector.create_threat_events(client_ip, geo_data)
        for t in proxy_threats:
            t.endpoint = endpoint
            t.method = method
            t.client_ip = client_ip
        all_threats.extend(proxy_threats)

        # 3. Header validation
        header_threats = self.header_validator.validate(request_headers, endpoint, method, client_ip)
        all_threats.extend(header_threats)

        # 4. Payload analysis
        if payload:
            payload_threats = self.payload_analyzer.analyze(payload, endpoint, method)
            for t in payload_threats:
                t.client_ip = client_ip
            all_threats.extend(payload_threats)

        # 5. RE tools detection
        re_threats = self.re_tools_detector.detect(
            request_headers, ua, payload, endpoint, method, client_ip
        )
        all_threats.extend(re_threats)

        # 6. APK signature verification
        apk_threat = await self.apk_verifier.verify(request_headers, client_ip)
        if apk_threat:
            all_threats.append(apk_threat)

        # 7. Rate analysis
        rate_threats = await self.rate_analyzer.analyze(client_ip, endpoint, method, user_id)
        all_threats.extend(rate_threats)

        # Enrich all threats with geo data
        for threat in all_threats:
            threat.geo_country = geo_data.country
            threat.geo_city = geo_data.city
            threat.asn = geo_data.asn
            threat.isp = geo_data.isp

        # Calculate overall risk score
        result.threats_detected = all_threats
        result.risk_score = self._calculate_risk_score(all_threats)

        # Check if any threat warrants auto-block
        if all_threats:
            await self._check_auto_block(result, client_ip, user_id)

        return result

    def _calculate_risk_score(self, threats: List[ThreatEvent]) -> float:
        """Calculate overall risk score (0-100)"""
        if not threats:
            return 0.0

        severity_weights = {
            Severity.LOW: 5,
            Severity.MEDIUM: 15,
            Severity.HIGH: 35,
            Severity.CRITICAL: 60,
        }

        total_score = 0.0
        for threat in threats:
            weight = severity_weights.get(threat.severity, 10)
            total_score += weight * threat.confidence

        # Cap at 100
        return min(100.0, total_score)

    async def _check_auto_block(self, result: DetectionResult, client_ip: str, user_id: Optional[str]):
        """Check if auto-block should be triggered"""
        # This would be called with a DB session in production
        # For now, we'll log the decision
        critical_threats = [t for t in result.threats_detected if t.severity == Severity.CRITICAL]
        high_threats = [t for t in result.threats_detected if t.severity == Severity.HIGH]

        # Auto-block on critical threats
        if critical_threats:
            result.should_block = True
            result.block_reason = f"Critical threat detected: {critical_threats[0].threat_type.value}"
            return

        # Auto-block on multiple high-severity threats
        if len(high_threats) >= 2:
            result.should_block = True
            result.block_reason = f"Multiple high-severity threats: {[t.threat_type.value for t in high_threats]}"
            return

        # Auto-block on high risk score
        if result.risk_score >= 80:
            result.should_block = True
            result.block_reason = f"High risk score: {result.risk_score:.1f}"
            return


# Global detector instance
threat_detector = ThreatDetector()


async def analyze_request(
    request_headers: Dict[str, str],
    client_ip: str,
    endpoint: str,
    method: str,
    payload: Optional[Dict] = None,
    user_id: Optional[str] = None,
    user_agent: Optional[str] = None,
) -> DetectionResult:
    """Convenience function for threat detection"""
    return await threat_detector.analyze(
        request_headers=request_headers,
        client_ip=client_ip,
        endpoint=endpoint,
        method=method,
        payload=payload,
        user_id=user_id,
        user_agent=user_agent,
    )