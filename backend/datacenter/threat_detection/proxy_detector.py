"""Proxy/VPN/Tor Detection"""

import os
import httpx
from typing import Optional, Dict, Any
from datacenter.threat_detection.models import GeoIPData, ThreatEvent, ThreatType, Severity
from datacenter.redis_client import get_cached_geoip, cache_geoip


class ProxyDetector:
    """Detects proxy, VPN, Tor, and hosting IPs"""

    def __init__(self):
        self.api_key = os.getenv("PROXY_DETECTION_API_KEY") or os.getenv("GEOIP_API_KEY")
        self.ipqualityscore_url = "https://ipqualityscore.com/api/json/ip/{api_key}/{ip}"
        self.ipapi_url = "https://ipapi.co/{ip}/json/"
        self.timeout = 5.0

    async def check(self, ip: str) -> GeoIPData:
        """Check IP for proxy/VPN/Tor/hosting"""
        # Check cache first
        cached = await get_cached_geoip(ip)
        if cached:
            return GeoIPData(**cached)

        # Try IPQualityScore if API key available
        if self.api_key:
            result = await self._check_ipqualityscore(ip)
            if result:
                await cache_geoip(ip, result.model_dump())
                return result

        # Fallback to ipapi.co
        result = await self._check_ipapi(ip)
        await cache_geoip(ip, result.model_dump())
        return result

    async def _check_ipqualityscore(self, ip: str) -> Optional[GeoIPData]:
        """Check using IPQualityScore API"""
        try:
            url = self.ipqualityscore_url.format(api_key=self.api_key, ip=ip)
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.get(url, params={
                    "strictness": 1,
                    "allow_public_access_points": "false",
                    "lighter_penalties": "false",
                })
                if response.status_code == 200:
                    data = response.json()
                    return GeoIPData(
                        country=data.get("country_code"),
                        city=data.get("city"),
                        isp=data.get("ISP"),
                        asn=data.get("ASN"),
                        is_proxy=data.get("proxy", False),
                        is_vpn=data.get("vpn", False),
                        is_tor=data.get("tor", False),
                        is_hosting=data.get("hosting", False),
                        latitude=data.get("latitude"),
                        longitude=data.get("longitude"),
                    )
        except Exception:
            pass
        return None

    async def _check_ipapi(self, ip: str) -> GeoIPData:
        """Check using ipapi.co (free tier)"""
        try:
            url = self.ipapi_url.format(ip=ip)
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.get(url)
                if response.status_code == 200:
                    data = response.json()
                    return GeoIPData(
                        country=data.get("country_code"),
                        country_name=data.get("country_name"),
                        city=data.get("city"),
                        region=data.get("region"),
                        isp=data.get("org"),
                        asn=data.get("asn"),
                        latitude=data.get("latitude"),
                        longitude=data.get("longitude"),
                        # ipapi.co free doesn't provide proxy/vpn/tor flags
                    )
        except Exception:
            pass
        return GeoIPData()

    def create_threat_events(self, ip: str, geo_data: GeoIPData) -> list[ThreatEvent]:
        """Create threat events from geo data"""
        threats = []

        if geo_data.is_proxy:
            threats.append(ThreatEvent(
                client_ip=ip,
                threat_type=ThreatType.PROXY_VPN_TOR,
                severity=Severity.HIGH,
                confidence=0.9,
                endpoint="/proxy-check",
                method="GET",
                metadata={"detection": "proxy", "geo": geo_data.model_dump()},
            ))

        if geo_data.is_vpn:
            threats.append(ThreatEvent(
                client_ip=ip,
                threat_type=ThreatType.PROXY_VPN_TOR,
                severity=Severity.HIGH,
                confidence=0.9,
                endpoint="/vpn-check",
                method="GET",
                metadata={"detection": "vpn", "geo": geo_data.model_dump()},
            ))

        if geo_data.is_tor:
            threats.append(ThreatEvent(
                client_ip=ip,
                threat_type=ThreatType.PROXY_VPN_TOR,
                severity=Severity.CRITICAL,
                confidence=0.95,
                endpoint="/tor-check",
                method="GET",
                metadata={"detection": "tor", "geo": geo_data.model_dump()},
            ))

        if geo_data.is_hosting:
            threats.append(ThreatEvent(
                client_ip=ip,
                threat_type=ThreatType.PROXY_VPN_TOR,
                severity=Severity.MEDIUM,
                confidence=0.7,
                endpoint="/hosting-check",
                method="GET",
                metadata={"detection": "hosting", "geo": geo_data.model_dump()},
            ))

        return threats