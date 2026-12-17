"""Initial migration - Create all tables

Revision ID: 0001
Revises: 
Create Date: 2025-01-15
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = '0001'
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Enable UUID extension
    op.execute('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"')
    op.execute('CREATE EXTENSION IF NOT EXISTS "pgcrypto"')

    # users table
    op.create_table(
        'users',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('device_id', sa.String(128), unique=True, nullable=False),
        sa.Column('platform', sa.String(16), nullable=False),
        sa.Column('app_version', sa.String(32)),
        sa.Column('os_version', sa.String(32)),
        sa.Column('first_seen_at', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column('last_seen_at', sa.DateTime(timezone=True), server_default=sa.func.now(), onupdate=sa.func.now(), nullable=False),
        sa.Column('is_active', sa.Boolean, default=True, nullable=False),
        sa.Column('uninstalled_at', sa.DateTime(timezone=True)),
        sa.Column('metadata', postgresql.JSONB, default=dict, nullable=False),
    )
    op.create_index('ix_users_device_id', 'users', ['device_id'], unique=True)
    op.create_index('ix_users_last_seen', 'users', ['last_seen_at'])
    op.create_index('ix_users_platform', 'users', ['platform'])

    # sessions table
    op.create_table(
        'sessions',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('started_at', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column('ended_at', sa.DateTime(timezone=True)),
        sa.Column('duration_sec', sa.Integer),
        sa.Column('message_count', sa.Integer, default=0),
        sa.Column('voice_call_sec', sa.Integer, default=0),
        sa.Column('video_call_sec', sa.Integer, default=0),
        sa.Column('fer_detections', sa.Integer, default=0),
        sa.Column('gifts_sent', sa.Integer, default=0),
        sa.Column('mods_used', postgresql.ARRAY(sa.Text), default=[]),
        sa.Column('client_ip', postgresql.INET),
        sa.Column('country', sa.String(2)),
        sa.Column('city', sa.String(128)),
        sa.Column('isp', sa.String(128)),
        sa.Column('asn', sa.Integer),
        sa.Column('user_agent', sa.Text),
        sa.Column('metadata', postgresql.JSONB, default=dict),
    )
    op.create_index('ix_sessions_user_id', 'sessions', ['user_id'])
    op.create_index('ix_sessions_started_at', 'sessions', ['started_at'])
    op.create_index('ix_sessions_client_ip', 'sessions', ['client_ip'])

    # token_usage table
    op.create_table(
        'token_usage',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('session_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('sessions.id', ondelete='SET NULL')),
        sa.Column('provider', sa.String(32), nullable=False),
        sa.Column('model', sa.String(128), nullable=False),
        sa.Column('date', sa.Date, server_default=sa.func.current_date(), nullable=False),
        sa.Column('prompt_tokens', sa.BigInteger, default=0),
        sa.Column('completion_tokens', sa.BigInteger, default=0),
        sa.Column('total_tokens', sa.BigInteger, default=0),
        sa.Column('request_count', sa.Integer, default=0),
        sa.Column('error_count', sa.Integer, default=0),
        sa.Column('metadata', postgresql.JSONB, default=dict),
    )
    op.create_unique_constraint('uq_token_usage_daily', 'token_usage', ['user_id', 'provider', 'model', 'date'])
    op.create_index('ix_token_usage_session', 'token_usage', ['session_id'])

    # feature_events table
    op.create_table(
        'feature_events',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('session_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('sessions.id', ondelete='SET NULL')),
        sa.Column('event_type', sa.String(32), nullable=False),
        sa.Column('event_subtype', sa.String(64)),
        sa.Column('timestamp', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column('duration_ms', sa.Integer),
        sa.Column('success', sa.Boolean, default=True),
        sa.Column('error_code', sa.String(64)),
        sa.Column('metadata', postgresql.JSONB, default=dict),
    )
    op.create_index('ix_feature_events_user_ts', 'feature_events', ['user_id', 'timestamp'])
    op.create_index('ix_feature_events_type', 'feature_events', ['event_type'])
    op.create_index('ix_feature_events_session', 'feature_events', ['session_id'])

    # install_events table
    op.create_table(
        'install_events',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('event_type', sa.String(16), nullable=False),
        sa.Column('timestamp', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column('app_version', sa.String(32)),
        sa.Column('os_version', sa.String(32)),
        sa.Column('client_ip', postgresql.INET),
        sa.Column('country', sa.String(2)),
        sa.Column('metadata', postgresql.JSONB, default=dict),
    )
    op.create_index('ix_install_events_user_ts', 'install_events', ['user_id', 'timestamp'])
    op.create_index('ix_install_events_type', 'install_events', ['event_type'])

    # retention_cohorts table
    op.create_table(
        'retention_cohorts',
        sa.Column('cohort_date', sa.Date, primary_key=True),
        sa.Column('day', sa.Integer, primary_key=True),
        sa.Column('total_installed', sa.Integer, nullable=False),
        sa.Column('active_users', sa.Integer, nullable=False),
        sa.Column('retention_rate', sa.Numeric(5, 2), nullable=False),
    )

    # threat_logs table
    op.create_table(
        'threat_logs',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('timestamp', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column('client_ip', postgresql.INET, nullable=False),
        sa.Column('user_agent', sa.Text),
        sa.Column('headers', postgresql.JSONB, default=dict),
        sa.Column('payload', postgresql.JSONB),
        sa.Column('endpoint', sa.String(256)),
        sa.Column('method', sa.String(16)),
        sa.Column('threat_type', sa.String(64), nullable=False),
        sa.Column('severity', sa.String(16), default='medium', nullable=False),
        sa.Column('confidence', sa.Numeric(3, 2), default=0.5),
        sa.Column('geo_country', sa.String(2)),
        sa.Column('geo_city', sa.String(128)),
        sa.Column('asn', sa.Integer),
        sa.Column('isp', sa.String(128)),
        sa.Column('is_blocked', sa.Boolean, default=False),
        sa.Column('blocked_at', sa.DateTime(timezone=True)),
        sa.Column('blocked_reason', sa.Text),
        sa.Column('reviewed_by', postgresql.UUID(as_uuid=True)),
        sa.Column('reviewed_at', sa.DateTime(timezone=True)),
        sa.Column('metadata', postgresql.JSONB, default=dict),
    )
    op.create_index('ix_threat_logs_ip', 'threat_logs', ['client_ip'])
    op.create_index('ix_threat_logs_ts', 'threat_logs', ['timestamp'])
    op.create_index('ix_threat_logs_type', 'threat_logs', ['threat_type'])
    op.create_index('ix_threat_logs_severity', 'threat_logs', ['severity'])
    op.create_index('ix_threat_logs_reviewed', 'threat_logs', ['reviewed_at'], postgresql_where=sa.text('reviewed_at IS NOT NULL'))

    # ip_blocks table
    op.create_table(
        'ip_blocks',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('ip_cidr', postgresql.CIDR, nullable=False),
        sa.Column('block_type', sa.String(16), default='permanent', nullable=False),
        sa.Column('reason', sa.Text, nullable=False),
        sa.Column('threat_count', sa.Integer, default=0),
        sa.Column('created_by', postgresql.UUID(as_uuid=True)),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column('expires_at', sa.DateTime(timezone=True)),
        sa.Column('is_active', sa.Boolean, default=True, nullable=False),
        sa.Column('metadata', postgresql.JSONB, default=dict),
    )
    op.create_index('ix_ip_blocks_cidr', 'ip_blocks', ['ip_cidr'], postgresql_using='gist')
    op.create_index('ix_ip_blocks_active', 'ip_blocks', ['is_active'], postgresql_where=sa.text('is_active'))

    # auto_block_rules table
    op.create_table(
        'auto_block_rules',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('name', sa.String(128), nullable=False),
        sa.Column('description', sa.Text),
        sa.Column('threat_type', sa.String(64)),
        sa.Column('min_threat_count', sa.Integer, nullable=False),
        sa.Column('window_minutes', sa.Integer, nullable=False),
        sa.Column('block_duration_minutes', sa.Integer),
        sa.Column('severity_threshold', sa.String(16)),
        sa.Column('is_enabled', sa.Boolean, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.func.now(), onupdate=sa.func.now()),
    )

    # admin_users table
    op.create_table(
        'admin_users',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('email', sa.String(256), unique=True, nullable=False),
        sa.Column('password_hash', sa.String(256), nullable=False),
        sa.Column('name', sa.String(128)),
        sa.Column('role', sa.String(32), default='admin'),
        sa.Column('is_active', sa.Boolean, default=True),
        sa.Column('last_login_at', sa.DateTime(timezone=True)),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('totp_secret', sa.String(64)),
    )

    # api_keys table
    op.create_table(
        'api_keys',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True, server_default=sa.text('gen_random_uuid()')),
        sa.Column('name', sa.String(128), nullable=False),
        sa.Column('key_hash', sa.String(256), nullable=False),
        sa.Column('key_prefix', sa.String(16), nullable=False),
        sa.Column('scopes', postgresql.ARRAY(sa.Text), default=[]),
        sa.Column('rate_limit', sa.Integer, default=1000),
        sa.Column('is_active', sa.Boolean, default=True),
        sa.Column('last_used_at', sa.DateTime(timezone=True)),
        sa.Column('expires_at', sa.DateTime(timezone=True)),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table('api_keys')
    op.drop_table('admin_users')
    op.drop_table('auto_block_rules')
    op.drop_table('ip_blocks')
    op.drop_table('threat_logs')
    op.drop_table('retention_cohorts')
    op.drop_table('install_events')
    op.drop_table('feature_events')
    op.drop_table('token_usage')
    op.drop_table('sessions')
    op.drop_table('users')
    op.execute('DROP EXTENSION IF EXISTS "pgcrypto"')
    op.execute('DROP EXTENSION IF EXISTS "uuid-ossp"')