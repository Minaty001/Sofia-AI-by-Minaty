"""Tests for Threat Detection Modules"""

import pytest
from datacenter.threat_detection.models import (
    ThreatEvent, ThreatType, Severity,
    REQUIRED_HEADERS, DEBUG_ENDPOINTS, RE_TOOL_SIGNATURES
)
from datacenter.threat_detection.payload_analyzer import PayloadAnalyzer
from datacenter.threat_detection.header_validator import HeaderValidator
from datacenter.threat_detection.re_tools_detector import REToolsDetector
from datacenter.threat_detection.rate_analyzer import RateAnalyzer
from datacenter.threat_detection.apk_verifier import APKVerifier


class TestPayloadAnalyzer:
    """Test payload analyzer"""

    @pytest.fixture
    def analyzer(self):
        return PayloadAnalyzer()

    def test_normal_payload(self, analyzer):
        """Test normal chat payload"""
        payload = {"message": "Hello, how are you?"}
        threats = analyzer.analyze(payload, "/chat", "POST")
        assert len(threats) == 0

    def test_payload_too_large(self, analyzer):
        """Test oversized payload"""
        payload = {"message": "x" * 2_000_000}
        threats = analyzer.analyze(payload, "/chat", "POST")
        assert len(threats) == 1
        assert threats[0].threat_type == ThreatType.MALFORMED_PAYLOAD
        assert "payload_too_large" in threats[0].metadata.get("reason", "")

    def test_excessive_json_depth(self, analyzer):
        """Test deeply nested JSON"""
        payload = {"a": {"b": {"c": {"d": {"e": {"f": "deep"}}}}}}
        # Create depth > 50
        deep = {}
        current = deep
        for i in range(60):
            current["next"] = {}
            current = current["next"]
        threats = analyzer.analyze(deep, "/chat", "POST")
        assert any(t.metadata.get("reason") == "excessive_json_depth" for t in threats)

    def test_sql_injection_detection(self, analyzer):
        """Test SQL injection detection"""
        payloads = [
            {"message": "Hello; DROP TABLE users; --"},
            {"message": "test' OR '1'='1"},
            {"message": "UNION SELECT * FROM passwords"},
        ]
        for payload in payloads:
            threats = analyzer.analyze(payload, "/chat", "POST")
            assert any(t.threat_type == ThreatType.PAYLOAD_INJECTION for t in threats)

    def test_command_injection_detection(self, analyzer):
        """Test command injection detection"""
        payloads = [
            {"message": "hello; cat /etc/passwd"},
            {"message": "test && whoami"},
            {"message": "`rm -rf /`"},
        ]
        for payload in payloads:
            threats = analyzer.analyze(payload, "/chat", "POST")
            assert any(t.threat_type == ThreatType.PAYLOAD_INJECTION for t in threats)

    def test_path_traversal_detection(self, analyzer):
        """Test path traversal detection"""
        payloads = [
            {"message": "load ../../etc/passwd"},
            {"message": "read %2e%2e%2fetc%2fpasswd"},
        ]
        for payload in payloads:
            threats = analyzer.analyze(payload, "/chat", "POST")
            assert any(t.threat_type == ThreatType.PAYLOAD_INJECTION for t in threats)

    def test_xss_detection(self, analyzer):
        """Test XSS detection"""
        payloads = [
            {"message": "<script>alert('xss')</script>"},
            {"message": "<img src=x onerror=alert(1)>"},
            {"message": "javascript:alert(1)"},
        ]
        for payload in payloads:
            threats = analyzer.analyze(payload, "/chat", "POST")
            assert any(t.threat_type == ThreatType.PAYLOAD_INJECTION for t in threats)

    def test_missing_required_field(self, analyzer):
        """Test missing required field for chat endpoint"""
        payload = {"mod": "pyaari"}  # Missing 'message'
        threats = analyzer.analyze(payload, "/chat", "POST")
        assert any(t.metadata.get("reason") == "missing_required_field_message" for t in threats)

    def test_message_too_long(self, analyzer):
        """Test message exceeding max length"""
        payload = {"message": "x" * 6000}
        threats = analyzer.analyze(payload, "/chat", "POST")
        assert any(t.metadata.get("reason") == "message_too_long" for t in threats)


class TestHeaderValidator:
    """Test header validator"""

    @pytest.fixture
    def validator(self):
        return HeaderValidator()

    def test_missing_required_headers(self, validator):
        """Test detection of missing required headers"""
        headers = {}  # No headers
        threats = validator.validate(headers, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.MISSING_HEADERS for t in threats)

    def test_missing_user_agent(self, validator):
        """Test missing User-Agent"""
        headers = {"x-app-version": "3.1.2", "x-device-id": "device123"}
        threats = validator.validate(headers, "/chat", "POST", "1.2.3.4")
        assert any(t.metadata.get("missing_header") == "User-Agent" for t in threats)

    def test_debug_endpoint_access(self, validator):
        """Test debug endpoint detection"""
        headers = {"user-agent": "Test/1.0"}
        for endpoint in ["/debug", "/actuator", "/metrics", "/healthz"]:
            threats = validator.validate(headers, endpoint, "GET", "1.2.3.4")
            assert any(t.threat_type == ThreatType.DEBUG_ENDPOINT for t in threats)

    def test_suspicious_user_agent(self, validator):
        """Test suspicious User-Agent detection"""
        suspicious_uas = [
            "python-requests/2.31",
            "curl/7.68.0",
            "sqlmap/1.0",
            "nmap",
            "bot",
            "scanner",
        ]
        for ua in suspicious_uas:
            headers = {"user-agent": ua, "x-app-version": "3.1.2"}
            threats = validator.validate(headers, "/chat", "POST", "1.2.3.4")
            assert any(t.threat_type == ThreatType.SUSPICIOUS_USER_AGENT for t in threats), f"Failed for UA: {ua}"

    def test_xff_spoofing(self, validator):
        """Test X-Forwarded-For spoofing detection"""
        headers = {
            "user-agent": "Test/1.0",
            "x-forwarded-for": "5.6.7.8",
            "x-real-ip": "1.2.3.4",
        }
        threats = validator.validate(headers, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.ALTERED_HEADERS for t in threats)

    def test_header_injection(self, validator):
        """Test header injection detection"""
        headers = {
            "user-agent": "Test/1.0\r\nX-Injected: value",
        }
        threats = validator.validate(headers, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.ALTERED_HEADERS for t in threats)


class TestREToolsDetector:
    """Test reverse engineering tools detector"""

    @pytest.fixture
    def detector(self):
        return REToolsDetector()

    def test_frida_header_detection(self, detector):
        """Test Frida header detection"""
        headers = {"x-frida-version": "16.0.0"}
        threats = detector.detect(headers, "Test/1.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_FRIDA for t in threats)

    def test_frida_user_agent_detection(self, detector):
        """Test Frida in User-Agent"""
        headers = {"user-agent": "frida/1.0"}
        threats = detector.detect(headers, "frida/1.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_FRIDA for t in threats)

    def test_xposed_detection(self, detector):
        """Test Xposed detection"""
        headers = {"user-agent": "Xposed/1.0"}
        threats = detector.detect(headers, "Xposed/1.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_XPOSED for t in threats)

    def test_edxposed_detection(self, detector):
        """Test EdXposed detection"""
        headers = {"user-agent": "EdXposed/1.0"}
        threats = detector.detect(headers, "EdXposed/1.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_XPOSED for t in threats)

    def test_lsposed_detection(self, detector):
        """Test LSPosed detection"""
        headers = {"user-agent": "LSPosed/1.0"}
        threats = detector.detect(headers, "LSPosed/1.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_XPOSED for t in threats)

    def test_magisk_detection(self, detector):
        """Test Magisk detection"""
        headers = {"user-agent": "Magisk/25.0"}
        threats = detector.detect(headers, "Magisk/25.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_MAGISK for t in threats)

    def test_objection_detection(self, detector):
        """Test Objection detection"""
        headers = {"user-agent": "Objection/1.0"}
        threats = detector.detect(headers, "Objection/1.0", None, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_FRIDA for t in threats)

    def test_frida_payload_detection(self, detector):
        """Test Frida artifacts in payload"""
        payload = {"script": "Interceptor.attach(Module.findExportByName('libc.so', 'open'), {...})"}
        threats = detector.detect({}, "Test/1.0", payload, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_FRIDA for t in threats)

    def test_xposed_payload_detection(self, detector):
        """Test Xposed artifacts in payload"""
        payload = {"code": "XposedBridge.hookAllMethods(findClass('android.app.Activity'), 'onCreate', {...})"}
        threats = detector.detect({}, "Test/1.0", payload, "/chat", "POST", "1.2.3.4")
        assert any(t.threat_type == ThreatType.RE_TOOLS_XPOSED for t in threats)


class TestRateAnalyzer:
    """Test rate analyzer"""

    @pytest.fixture
    def analyzer(self):
        return RateAnalyzer()

    @pytest.mark.asyncio
    async def test_rate_limit_check(self, analyzer):
        """Test basic rate limit check"""
        from datacenter.redis_client import get_redis
        redis = get_redis()
        await redis.flushdb()

        # First request should be allowed
        allowed, count, ttl = await analyzer._check_rate_limit("test:key", 5, 60)
        assert allowed is True
        assert count == 1

        # Make 5 requests
        for _ in range(4):
            await analyzer._check_rate_limit("test:key", 5, 60)

        # 6th should be denied
        allowed, count, ttl = await analyzer._check_rate_limit("test:key", 5, 60)
        assert allowed is False

    @pytest.mark.asyncio
    async def test_behavioral_anomaly_detection(self, analyzer):
        """Test statistical anomaly detection"""
        from datacenter.redis_client import get_redis
        redis = get_redis()
        await redis.flushdb()

        client_ip = "1.2.3.4"
        history_key = f"rate_history:ip:{client_ip}"

        # Simulate normal traffic (2 req/min for 10 minutes)
        import time
        base_time = int(time.time()) - 600
        for i in range(10):
            minute_start = base_time + (i * 60)
            for _ in range(2):
                await redis.zadd(history_key, {f"{minute_start}:req": minute_start})

        # Now sudden burst (20 requests in current minute)
        now = int(time.time())
        for _ in range(20):
            await redis.zadd(history_key, {f"{now}:req": now})

        threats = await analyzer._check_behavioral_anomalies(client_ip, "/chat", None)
        assert any(t.metadata.get("anomaly_type") == "burst" for t in threats)


class TestAPKVerifier:
    """Test APK signature verifier"""

    @pytest.fixture
    def verifier(self):
        return APKVerifier()

    @pytest.mark.asyncio
    async def test_no_signature_header(self, verifier):
        """Test request without APK signature header"""
        headers = {"user-agent": "Test/1.0"}
        threat = await verifier.verify(headers, "1.2.3.4")
        assert threat is None  # No signature = no verification (could be old version)

    @pytest.mark.asyncio
    async def test_missing_package_name(self, verifier):
        """Test signature without package name"""
        headers = {"x-apk-signature": "abc123", "user-agent": "Test/1.0"}
        threat = await verifier.verify(headers, "1.2.3.4")
        assert threat is not None
        assert threat.threat_type.value == "apk_sig_fail"
        assert threat.metadata.get("reason") == "missing_package_name"

    @pytest.mark.asyncio
    async def test_invalid_signature(self, verifier):
        """Test invalid signature"""
        # Add known hash
        verifier.add_known_hash("com.test.app", "correct_hash")

        headers = {
            "x-apk-signature": "wrong_hash",
            "x-apk-package-name": "com.test.app",
            "user-agent": "Test/1.0",
        }
        threat = await verifier.verify(headers, "1.2.3.4")
        assert threat is not None
        assert threat.threat_type.value == "apk_sig_fail"
        assert threat.metadata.get("reason") == "signature_mismatch"

    @pytest.mark.asyncio
    async def test_valid_signature(self, verifier):
        """Test valid signature"""
        verifier.add_known_hash("com.test.app", "correct_hash")

        headers = {
            "x-apk-signature": "correct_hash",
            "x-apk-package-name": "com.test.app",
            "user-agent": "Test/1.0",
        }
        threat = await verifier.verify(headers, "1.2.3.4")
        assert threat is None  # Valid signature = no threat