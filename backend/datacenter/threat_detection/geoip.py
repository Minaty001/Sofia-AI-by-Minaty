"""GeoIP Service - IP Geolocation & Enrichment"""

import os
import httpx
from typing import Optional, Dict, Any
from datacenter.threat_detection.models import GeoIPData
from datacenter.redis_client import get_cached_geoip, cache_geoip


class GeoIPService:
    """IP geolocation service with caching"""

    def __init__(self):
        self.api_key = os.getenv("GEOIP_API_KEY")
        self.providers = [
            self._lookup_ipapi,
            self._lookup_ipinfo,
            self._lookup_abstractapi,
        ]

    async def lookup(self, ip: str) -> GeoIPData:
        """Lookup IP geolocation with fallback providers"""
        # Skip private/reserved IPs
        if self._is_private_ip(ip):
            return GeoIPData(
                country="LOCAL",
                city="Local Network",
                isp="Private Network",
            )

        # Check cache first
        cached = await get_cached_geoip(ip)
        if cached:
            return GeoIPData(**cached)

        # Try each provider until one succeeds
        for provider in self.providers:
            try:
                result = await provider(ip)
                if result and (result.country or result.city):
                    await cache_geoip(ip, result.model_dump())
                    return result
            except Exception:
                continue

        # Return empty result if all providers fail
        return GeoIPData()

    def _is_private_ip(self, ip: str) -> bool:
        """Check if IP is private/reserved"""
        private_ranges = [
            "10.", "172.16.", "172.17.", "172.18.", "172.19.",
            "172.20.", "172.21.", "172.22.", "172.23.",
            "172.24.", "172.25.", "172.26.", "172.27.",
            "172.28.", "172.29.", "172.30.", "172.31.",
            "192.168.", "127.", "169.254.", "::1", "fe80:",
        ]
        return any(ip.startswith(r) for r in private_ranges)

    async def _lookup_ipapi(self, ip: str) -> Optional[GeoIPData]:
        """Lookup using ipapi.co (free tier: 1000/day)"""
        url = f"https://ipapi.co/{ip}/json/"
        params = {}
        if self.api_key:
            params["key"] = self.api_key

        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(url, params=params)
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
                )
        return None

    async def _lookup_ipinfo(self, ip: str) -> Optional[GeoIPData]:
        """Lookup using ipinfo.io"""
        token = os.getenv("IPINFO_TOKEN") or self.api_key
        if not token:
            return None

        url = f"https://ipinfo.io/{ip}/json"
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(url, params={"token": token})
            if response.status_code == 200:
                data = response.json()
                # Parse ASN from org field (e.g., "AS14618 Amazon.com, Inc.")
                asn = None
                isp = data.get("org")
                if isp and isp.startswith("AS"):
                    parts = isp.split(" ", 1)
                    try:
                        asn = int(parts[0][2:])
                        isp = parts[1] if len(parts) > 1 else isp
                    except (ValueError, IndexError):
                        pass

                loc = data.get("loc", "").split(",")
                latitude = float(loc[0]) if len(loc) > 0 and loc[0] else None
                longitude = float(loc[1]) if len(loc) > 1 and loc[1] else None

                return GeoIPData(
                    country=data.get("country"),
                    country_name=data.get("country"),
                    city=data.get("city"),
                    region=data.get("region"),
                    isp=isp,
                    asn=asn,
                    latitude=latitude,
                    longitude=longitude,
                )
        return None

    async def _lookup_abstractapi(self, ip: str) -> Optional[GeoIPData]:
        """Lookup using AbstractAPI (if configured)"""
        api_key = os.getenv("ABSTRACT_API_KEY")
        if not api_key:
            return None

        url = "https://ipgeolocation.abstractapi.com/v1/"
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(url, params={"api_key": api_key, "ip_address": ip})
            if response.status_code == 200:
                data = response.json()
                return GeoIPData(
                    country=data.get("country_code"),
                    country_name=data.get("country"),
                    city=data.get("city"),
                    region=data.get("region"),
                    isp=data.get("connection", {}).get("isp_name"),
                    asn=data.get("connection", {}).get("asn"),
                    latitude=data.get("latitude"),
                    longitude=data.get("longitude"),
                )
        return None

    async def enrich_threat_event(self, threat: Any) -> Any:
        """Enrich threat event with geo data"""
        geo = await self.lookup(threat.client_ip)
        threat.geo_country = geo.country
        threat.geo_city = geo.city
        threat.asn = geo.asn
        threat.isp = geo.isp
        return threat


# Singleton instance
geoip_service = GeoIPService()


async def lookup_geoip(ip: str) -> GeoIPData:
    """Convenience function for geoip lookup"""
    return await geoip_service.lookup(ip)