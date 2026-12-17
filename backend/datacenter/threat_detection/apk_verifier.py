"""APK Signature Verification"""

import os
import hashlib
from typing import Dict, List, Optional
from datacenter.threat_detection.models import ThreatEvent, ThreatType, Severity, APKSignature
from datacenter.redis_client import get_json, set_json


class APKVerifier:
    """Verifies APK signatures against known good hashes"""

    def __init__(self):
        self.known_hashes: Dict[str, List[str]] = {}  # package_name -> [hashes]
        self.cache_ttl = 3600  # 1 hour
        self._load_known_hashes()

    def _load_known_hashes(self):
        """Load known good APK signature hashes from environment or file"""
        # In production, load from secure config/file
        # Format: PACKAGE_NAME=hash1,hash2,hash3
        known_hashes_env = os.getenv("KNOWN_APK_HASHES", "")
        if known_hashes_env:
            for entry in known_hashes_env.split(";"):
                if "=" in entry:
                    pkg, hashes = entry.split("=", 1)
                    self.known_hashes[pkg.strip()] = [h.strip() for h in hashes.split(",")]

        # Default known hashes for Sofia app
        self.known_hashes.setdefault("com.sofia.companion", [
            # Add your actual release signing certificate SHA-256 hashes here
            # Example: "a1b2c3d4e5f6...",
        ])

    async def verify(self, headers: Dict[str, str], client_ip: str) -> Optional[ThreatEvent]:
        """Verify APK signature from headers"""
        headers_lower = {k.lower(): v for k, v in headers.items()}

        # Extract APK info from headers
        signature_hash = headers_lower.get("x-apk-signature")
        package_name = headers_lower.get("x-apk-package-name")
        version_code = headers_lower.get("x-apk-version-code")
        version_name = headers_lower.get("x-apk-version-name")

        if not signature_hash:
            # No signature provided - could be old app version or non-app request
            return None

        if not package_name:
            return ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.APK_SIG_FAIL,
                severity=Severity.HIGH,
                confidence=0.8,
                endpoint="/apk-verify",
                method="HEADER",
                metadata={
                    "reason": "missing_package_name",
                    "signature_hash": signature_hash[:32] + "...",
                },
            )

        # Check against known hashes
        known = self.known_hashes.get(package_name, [])
        is_valid = signature_hash.lower() in [h.lower() for h in known]

        apk_sig = APKSignature(
            package_name=package_name,
            version_code=int(version_code) if version_code and version_code.isdigit() else 0,
            version_name=version_name or "unknown",
            signature_hash=signature_hash,
            is_valid=is_valid,
            known_hashes=known,
        )

        # Cache result
        cache_key = f"apk_verify:{package_name}:{signature_hash}"
        await set_json(cache_key, apk_sig.model_dump(), self.cache_ttl)

        if not is_valid:
            return ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.APK_SIG_FAIL,
                severity=Severity.CRITICAL,
                confidence=0.99,
                endpoint="/apk-verify",
                method="HEADER",
                metadata={
                    "package_name": package_name,
                    "version_code": version_code,
                    "version_name": version_name,
                    "provided_hash": signature_hash,
                    "known_hashes_count": len(known),
                    "reason": "signature_mismatch",
                },
            )

        return None

    async def get_cached_verification(self, package_name: str, signature_hash: str) -> Optional[APKSignature]:
        """Get cached APK verification result"""
        cache_key = f"apk_verify:{package_name}:{signature_hash}"
        data = await get_json(cache_key)
        if data:
            return APKSignature(**data)
        return None

    def add_known_hash(self, package_name: str, signature_hash: str):
        """Add a known good hash (for CI/CD integration)"""
        if package_name not in self.known_hashes:
            self.known_hashes[package_name] = []
        if signature_hash.lower() not in [h.lower() for h in self.known_hashes[package_name]]:
            self.known_hashes[package_name].append(signature_hash.lower())

    def remove_known_hash(self, package_name: str, signature_hash: str):
        """Remove a known hash"""
        if package_name in self.known_hashes:
            self.known_hashes[package_name] = [
                h for h in self.known_hashes[package_name]
                if h.lower() != signature_hash.lower()
            ]

    @staticmethod
    def compute_signature_hash(apk_path: str) -> str:
        """Compute SHA-256 of APK signing certificate"""
        # This would be used in CI/CD to compute the hash
        # For Android: extract CERT.RSA from META-INF and compute SHA-256
        # This is a placeholder - actual implementation needs apksigner or similar
        try:
            import subprocess
            result = subprocess.run(
                ["apksigner", "verify", "--print-certs", apk_path],
                capture_output=True, text=True, timeout=30
            )
            # Parse output for SHA-256
            for line in result.stdout.split("\n"):
                if "SHA-256:" in line:
                    return line.split("SHA-256:")[1].strip().replace(" ", "").lower()
        except Exception:
            pass
        return ""