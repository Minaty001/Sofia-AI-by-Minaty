"""Rate Analysis - Behavioral Anomaly Detection"""

import time
import statistics
from typing import Dict, List, Optional
from collections import defaultdict
from datacenter.threat_detection.models import ThreatEvent, ThreatType, Severity, RateLimitInfo
from datacenter.redis_client import get_redis


class RateAnalyzer:
    """Analyzes request patterns for behavioral anomalies"""

    def __init__(self):
        self.windows = {
            "minute": 60,
            "5minute": 300,
            "hour": 3600,
        }
        self.anomaly_thresholds = {
            "zscore": 3.0,  # Standard deviations from mean
            "burst_multiplier": 5.0,  # Sudden burst detection
            "min_samples": 10,  # Minimum samples for statistical analysis
        }

    async def analyze(
        self,
        client_ip: str,
        endpoint: str,
        method: str,
        user_id: Optional[str] = None,
    ) -> List[ThreatEvent]:
        """Analyze request rate for anomalies"""
        threats = []

        # Check per-IP rate limits
        ip_threats = await self._check_ip_rate_limits(client_ip, endpoint, method)
        threats.extend(ip_threats)

        # Check per-user rate limits if user_id provided
        if user_id:
            user_threats = await self._check_user_rate_limits(user_id, endpoint, method)
            threats.extend(user_threats)

        # Check for behavioral anomalies (statistical)
        anomaly_threats = await self._check_behavioral_anomalies(client_ip, endpoint, user_id)
        threats.extend(anomaly_threats)

        return threats

    async def _check_ip_rate_limits(
        self,
        client_ip: str,
        endpoint: str,
        method: str,
    ) -> List[ThreatEvent]:
        """Check IP-based rate limits"""
        threats = []

        # Global IP rate limit
        global_key = f"ratelimit:ip:{client_ip}:global"
        allowed, count, ttl = await self._check_rate_limit(global_key, 100, 60)  # 100/min

        if not allowed:
            threats.append(ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.RATE_ANOMALY,
                severity=Severity.HIGH,
                confidence=0.9,
                endpoint=endpoint,
                method=method,
                metadata={
                    "limit_type": "ip_global",
                    "current_count": count,
                    "limit": 100,
                    "window": 60,
                },
            ))

        # Endpoint-specific IP rate limit
        endpoint_key = f"ratelimit:ip:{client_ip}:{endpoint.replace('/', '_')}"
        allowed, count, ttl = await self._check_rate_limit(endpoint_key, 30, 60)  # 30/min per endpoint

        if not allowed:
            threats.append(ThreatEvent(
                client_ip=client_ip,
                threat_type=ThreatType.RATE_ANOMALY,
                severity=Severity.MEDIUM,
                confidence=0.8,
                endpoint=endpoint,
                method=method,
                metadata={
                    "limit_type": "ip_endpoint",
                    "current_count": count,
                    "limit": 30,
                    "window": 60,
                },
            ))

        return threats

    async def _check_user_rate_limits(
        self,
        user_id: str,
        endpoint: str,
        method: str,
    ) -> List[ThreatEvent]:
        """Check user-based rate limits"""
        threats = []

        # Global user rate limit
        global_key = f"ratelimit:user:{user_id}:global"
        allowed, count, ttl = await self._check_rate_limit(global_key, 60, 60)  # 60/min

        if not allowed:
            threats.append(ThreatEvent(
                client_ip="",  # Will be filled by caller
                threat_type=ThreatType.RATE_ANOMALY,
                severity=Severity.MEDIUM,
                confidence=0.85,
                endpoint=endpoint,
                method=method,
                metadata={
                    "limit_type": "user_global",
                    "current_count": count,
                    "limit": 60,
                    "window": 60,
                    "user_id": user_id,
                },
            ))

        return threats

    async def _check_behavioral_anomalies(
        self,
        client_ip: str,
        endpoint: str,
        user_id: Optional[str] = None,
    ) -> List[ThreatEvent]:
        """Check for statistical behavioral anomalies"""
        threats = []

        redis = get_redis()

        # Get request history for this IP (last hour)
        history_key = f"rate_history:ip:{client_ip}"
        now = int(time.time())
        hour_ago = now - 3600

        # Clean old entries and get current window counts
        await redis.zremrangebyscore(history_key, 0, hour_ago)

        # Get per-minute counts for last hour
        minute_counts = []
        for i in range(60):
            minute_start = now - (i * 60)
            minute_end = minute_start + 60
            count = await redis.zcount(history_key, minute_start, minute_end)
            minute_counts.append(count)

        # Record current request
        await redis.zadd(history_key, {f"{now}:{endpoint}": now})
        await redis.expire(history_key, 3600)

        # Need minimum samples for statistical analysis
        if len([c for c in minute_counts if c > 0]) < self.anomaly_thresholds["min_samples"]:
            return threats

        # Calculate statistics
        non_zero_counts = [c for c in minute_counts if c > 0]
        if len(non_zero_counts) < 2:
            return threats

        mean_count = statistics.mean(non_zero_counts)
        stdev_count = statistics.stdev(non_zero_counts) if len(non_zero_counts) > 1 else 0

        # Current minute count
        current_minute = minute_counts[0] if minute_counts else 0

        # Check for z-score anomaly
        if stdev_count > 0:
            zscore = abs(current_minute - mean_count) / stdev_count
            if zscore > self.anomaly_thresholds["zscore"]:
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.RATE_ANOMALY,
                    severity=Severity.HIGH,
                    confidence=min(0.95, 0.6 + zscore * 0.1),
                    endpoint=endpoint,
                    method="STATS",
                    metadata={
                        "anomaly_type": "zscore",
                        "zscore": round(zscore, 2),
                        "current_count": current_minute,
                        "mean": round(mean_count, 2),
                        "stdev": round(stdev_count, 2),
                    },
                ))

        # Check for burst (sudden spike)
        if len(minute_counts) >= 2:
            prev_minute = minute_counts[1]
            if prev_minute > 0 and current_minute > prev_minute * self.anomaly_thresholds["burst_multiplier"]:
                threats.append(ThreatEvent(
                    client_ip=client_ip,
                    threat_type=ThreatType.RATE_ANOMALY,
                    severity=Severity.HIGH,
                    confidence=0.85,
                    endpoint=endpoint,
                    method="STATS",
                    metadata={
                        "anomaly_type": "burst",
                        "current_count": current_minute,
                        "previous_count": prev_minute,
                        "multiplier": round(current_minute / prev_minute, 2),
                    },
                ))

        return threats

    async def _check_rate_limit(self, key: str, limit: int, window: int) -> tuple[bool, int, int]:
        """Check rate limit using sliding window"""
        redis = get_redis()
        now = int(time.time())
        window_start = now - window

        pipe = redis.pipeline()
        pipe.zremrangebyscore(key, 0, window_start)
        pipe.zcard(key)
        pipe.zadd(key, {f"{now}:{time.time_ns()}": now})
        pipe.expire(key, window + 1)
        results = await pipe.execute()

        current_count = results[1] + 1
        ttl = await redis.ttl(key)

        if current_count > limit:
            # Remove the one we just added
            await redis.zrem(key, f"{now}:{time.time_ns()}")
            return False, current_count, max(ttl, 0)

        return True, current_count, max(ttl, 0)

    async def get_rate_limit_info(self, client_ip: str, endpoint: str) -> RateLimitInfo:
        """Get current rate limit status"""
        redis = get_redis()

        global_key = f"ratelimit:ip:{client_ip}:global"
        endpoint_key = f"ratelimit:ip:{client_ip}:{endpoint.replace('/', '_')}"

        global_count = await redis.zcard(global_key)
        endpoint_count = await redis.zcard(endpoint_key)

        return RateLimitInfo(
            identifier=client_ip,
            endpoint=endpoint,
            current_count=max(global_count, endpoint_count),
            limit=100,  # global limit
            window_seconds=60,
            is_limited=global_count >= 100 or endpoint_count >= 30,
        )