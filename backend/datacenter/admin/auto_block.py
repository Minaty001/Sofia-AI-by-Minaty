"""Auto-Block Engine - Automatic IP Blocking Based on Rules"""

from datetime import datetime, timedelta
from typing import Optional, List
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from datacenter.models import AutoBlockRule, IPBlock
from datacenter.admin.ip_blocks import IPBlockService
from datacenter.redis_client import get_threat_count
from datacenter.threat_detection.models import ThreatType, Severity


class AutoBlockEngine:
    """Evaluates and executes automatic IP blocking"""

    def __init__(self, db: AsyncSession):
        self.db = db
        self.block_service = IPBlockService(db)

    async def should_block(
        self,
        client_ip: str,
        threat_type: ThreatType,
        severity: Severity,
    ) -> Optional[AutoBlockRule]:
        """Check if any auto-block rule matches"""
        threat_count = await get_threat_count(client_ip)
        rules = await self.get_active_rules()

        severity_order = {
            Severity.LOW: 0,
            Severity.MEDIUM: 1,
            Severity.HIGH: 2,
            Severity.CRITICAL: 3,
        }
        threat_severity_level = severity_order.get(severity, 1)

        for rule in rules:
            # Check threat type match
            if rule.threat_type and rule.threat_type != threat_type.value:
                continue

            # Check severity threshold
            if rule.severity_threshold:
                rule_severity_level = severity_order.get(Severity(rule.severity_threshold), 1)
                if threat_severity_level < rule_severity_level:
                    continue

            # Check threat count threshold
            if threat_count >= rule.min_threat_count:
                return rule

        return None

    async def execute_auto_block(
        self,
        client_ip: str,
        rule: AutoBlockRule,
        threat_type: ThreatType,
        severity: Severity,
    ) -> Optional[IPBlock]:
        """Execute auto-block based on matched rule"""
        threat_count = await get_threat_count(client_ip)

        # Determine block duration
        block_type = "permanent"
        expires_at = None

        if rule.block_duration_minutes:
            block_type = "temporary"
            expires_at = datetime.utcnow() + timedelta(minutes=rule.block_duration_minutes)

        try:
            block = await self.block_service.block_ip(
                ip_cidr=f"{client_ip}/32",
                block_type=block_type,
                reason=f"Auto-block: {rule.name} ({threat_count} {threat_type.value} threats in {rule.window_minutes}min, severity: {severity.value})",
                threat_count=threat_count,
                created_by=None,  # Auto
                expires_at=expires_at,
            )
            return block
        except ValueError as e:
            # Block already exists or overlaps
            return None

    async def get_active_rules(self) -> List[AutoBlockRule]:
        """Get all enabled auto-block rules"""
        from datacenter.admin.ip_blocks import AutoBlockRuleService
        rule_service = AutoBlockRuleService(self.db)
        return await rule_service.get_enabled_rules()

    async def process_threat(
        self,
        client_ip: str,
        threat_type: ThreatType,
        severity: Severity,
    ) -> Optional[IPBlock]:
        """Process a threat event through auto-block engine"""
        rule = await self.should_block(client_ip, threat_type, severity)
        if rule:
            return await self.execute_auto_block(client_ip, rule, threat_type, severity)
        return None

    async def get_stats(self) -> dict:
        """Get auto-block statistics"""
        from sqlalchemy import select, func

        # Total auto-blocks
        stmt = select(func.count(IPBlock.id)).where(IPBlock.created_by.is_(None))
        total_auto = (await self.db.execute(stmt)).scalar() or 0

        # Active auto-blocks
        stmt = select(func.count(IPBlock.id)).where(
            and_(IPBlock.created_by.is_(None), IPBlock.is_active == True)
        )
        active_auto = (await self.db.execute(stmt)).scalar() or 0

        # Rules
        stmt = select(func.count(AutoBlockRule.id)).where(AutoBlockRule.is_enabled == True)
        enabled_rules = (await self.db.execute(stmt)).scalar() or 0

        return {
            "total_auto_blocks": total_auto,
            "active_auto_blocks": active_auto,
            "enabled_rules": enabled_rules,
        }