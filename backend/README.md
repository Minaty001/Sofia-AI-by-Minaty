# Sofia Datacenter — Backend Analytics, Threat Detection & Admin System

Production-grade backend for Sofia AI companion app with comprehensive analytics, reverse engineering detection, and admin dashboard.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Sofia Datacenter                           │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │   Analytics │  │   Threat    │  │    Admin    │             │
│  │   Pipeline  │  │  Detection  │  │  Dashboard  │             │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘             │
│         │                │                │                    │
│         └────────────────┼────────────────┘                    │
│                          ▼                                     │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              FastAPI Application (app.py)               │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │  │
│  │  │  Brain   │ │ Emotion  │ │ Memory   │ │ Harness  │   │  │
│  │  │ Engine   │ │ Engine   │ │ Systems  │ │  Loop    │   │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │  │
│  └─────────────────────────────────────────────────────────┘  │
│                          │                                     │
│         ┌────────────────┼────────────────┐                    │
│         ▼                ▼                ▼                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │ PostgreSQL  │  │    Redis    │  │  Render.com │             │
│  │  (Primary)  │  │  (Cache/    │  │  (Deploy)   │             │
│  │             │  │   Rate Lim) │  │             │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 Features

### 📊 Analytics Pipeline
- **User Tracking**: Device IDs, platforms, app versions, install/uninstall events
- **Session Analytics**: Duration, message counts, voice/video call metrics, FER detections
- **Token Usage**: Per-user, per-provider, per-model daily aggregation
- **Feature Events**: Chat, voice, video, FER, gifts, mod changes
- **Retention Cohorts**: Day 1, 7, 30 retention rates
- **Churn Indicators**: Inactive users (7d, 30d)
- **Dashboard API**: Admin-only summary with filtering

### 🛡️ Threat Detection
| Threat Type | Detection Method | Severity |
|-------------|------------------|----------|
| Proxy/VPN/Tor | IPQualityScore + ipapi.co | HIGH |
| Malformed Payload | JSON validation, size/depth limits | MEDIUM |
| Rapid Sequential | Rate limiting + burst detection | MEDIUM |
| Missing Headers | Required header validation | MEDIUM |
| Altered Headers | X-Forwarded-For spoofing, injection | HIGH |
| Debug Endpoints | Access to `/debug`, `/actuator`, etc. | CRITICAL |
| Frida | Header/UA/payload signatures | CRITICAL |
| Xposed/EdXposed/LSPosed | Header/UA signatures | CRITICAL |
| Magisk/Zygisk | Header/UA signatures | HIGH |
| APK Signature Fail | SHA-256 cert verification | CRITICAL |
| Rate Anomaly | Z-score + burst detection | HIGH |

### 👑 Admin Dashboard
- **JWT RS256 + Argon2id + TOTP 2FA** authentication
- **Threat Log Review**: Filter by type, severity, date, IP
- **IP Block Management**: CIDR support, permanent/temporary blocks
- **Auto-Block Rules**: Configurable thresholds with severity filtering
- **Analytics Export**: JSON/CSV for users, sessions, tokens, features, threats

## 📦 Quick Start

### Prerequisites
- Python 3.11+
- PostgreSQL 16+
- Redis 7+

### Local Development

```bash
# Clone and setup
cd sofia-backend
cp .env.example .env
# Edit .env with your values

# Start with Docker Compose
docker-compose up -d

# Run migrations
docker-compose exec api alembic upgrade head

# Access API at http://localhost:8000
# Adminer at http://localhost:8080
```

### Manual Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements-dev.txt

# Generate JWT keys
openssl genrsa -out keys/private.pem 2048
openssl rsa -in keys/private.pem -pubout -out keys/public.pem

# Set environment variables
export JWT_PRIVATE_KEY="$(cat keys/private.pem)"
export JWT_PUBLIC_KEY="$(cat keys/public.pem)"
# ... other vars from .env.example

# Run migrations
alembic upgrade head

# Start development server
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

## 🌐 Deployment (Render.com)

### 1. Create Services
- **PostgreSQL** (Starter plan, Singapore region)
- **Redis** (Starter plan, Singapore region)
- **Web Service** (Connect to GitHub repo)

### 2. Configure Environment Variables
Render auto-populates `DATABASE_URL` and `REDIS_URL`. Add these manually:

| Variable | Source | Required |
|----------|--------|----------|
| `APP_AUTH_TOKEN` | Auto-generate | Yes |
| `SECRET_KEY` | Auto-generate | Yes |
| `JWT_PRIVATE_KEY` | Manual (from keys/private.pem) | Yes |
| `JWT_PUBLIC_KEY` | Manual (from keys/public.pem) | Yes |
| `GEOIP_API_KEY` | Manual (ipapi.com) | Yes |
| `PROXY_DETECTION_API_KEY` | Manual (IPQualityScore) | No |
| `KNOWN_APK_HASHES` | Manual (from CI/CD) | Yes |
| `GROQ_API_KEY` | Manual | Optional |
| `OPENROUTER_API_KEY` | Manual | Optional |
| `NVIDIA_API_KEY` | Manual | Optional |
| `OPENCODE_ZEN_API_KEY` | Manual | Optional |

### 3. Deploy
Push to main branch → Auto-deploy via `render.yaml`

## 📚 API Reference

### Analytics Endpoints (API Key Required)
```
POST   /api/v1/analytics/install           # Register install
POST   /api/v1/analytics/session/start     # Start session
POST   /api/v1/analytics/session/end       # End session
POST   /api/v1/analytics/feature           # Log feature event
POST   /api/v1/analytics/tokens            # Log token usage
GET    /api/v1/analytics/dashboard/summary # Dashboard (admin)
GET    /api/v1/analytics/export            # Export data (admin)
```

### Admin Endpoints (JWT + 2FA Required)
```
POST   /api/v1/admin/auth/login            # Admin login
POST   /api/v1/admin/auth/refresh          # Refresh token
GET    /api/v1/admin/threats               # List threats
POST   /api/v1/admin/threats/{id}/review   # Review threat
GET    /api/v1/admin/ip-blocks             # List IP blocks
POST   /api/v1/admin/ip-blocks             # Create IP block
DELETE /api/v1/admin/ip-blocks/{id}        # Remove IP block
GET    /api/v1/admin/auto-block-rules      # List auto-block rules
POST   /api/v1/admin/auto-block-rules      # Create rule
GET    /api/v1/admin/analytics/summary     # Dashboard
GET    /api/v1/admin/analytics/export      # Export
```

### Health Check
```
GET /health  # Returns service status, DB/Redis connectivity, provider status
```

## 🔐 Security

### Authentication Layers
| Layer | Mechanism |
|-------|-----------|
| Analytics API | HMAC-SHA256 API Keys with scopes |
| Admin Dashboard | RS256 JWT + Argon2id + TOTP 2FA |
| Internal Services | mTLS (Render VPC) |
| Mobile App | Device ID + APK Signature + APP_AUTH_TOKEN |

### Rate Limits
| Scope | Limit | Window |
|-------|-------|--------|
| Per IP (global) | 100 req | 1 min |
| Per IP (/chat) | 30 req | 1 min |
| Per User (global) | 60 req | 1 min |
| Per API Key | Configurable | 1 min |
| Admin Login | 5 req | 5 min |

### Encryption
- **At Rest**: Render-managed AES-256 (PostgreSQL, Redis)
- **In Transit**: TLS 1.3
- **Passwords**: Argon2id (memory-hard)
- **API Keys**: SHA-256 hash only

## 🧪 Testing

```bash
# Run all tests
pytest tests/ -v --tb=short

# Run with coverage
pytest tests/ --cov=. --cov-report=html

# Type checking
mypy .

# Linting
ruff check .
```

## 📁 Project Structure

```
sofia-backend/
├── app.py                      # FastAPI application
├── brain.py                    # Core brain engine
├── brain_learner.py            # Neural trait learner
├── conversation_intent.py      # Intent classifier
├── train_fer.py                # FER training pipeline
├── brain/                      # Brain modules
├── emotion/                    # Emotion engines
├── memory/                     # Memory systems
├── harness/                    # Evaluation harness
├── datacenter/                 # NEW: Analytics & Security
│   ├── models.py               # SQLAlchemy models
│   ├── database.py             # Async DB setup
│   ├── redis_client.py         # Redis pool + helpers
│   ├── analytics/              # Analytics pipeline
│   ├── threat_detection/       # Threat detection modules
│   ├── admin/                  # Admin dashboard
│   ├── middleware/             # FastAPI middleware
│   └── migrations/             # Alembic migrations
├── models/                     # FER weights
├── tests/                      # Test suite
├── requirements.txt            # Production deps
├── requirements-dev.txt        # Dev deps
├── pyproject.toml              # Tool config
├── alembic.ini                 # Migration config
├── render.yaml                 # Render deployment
├── Dockerfile                  # Container image
├── docker-compose.yml          # Local development
└── .env.example                # Environment template
```

## 🔧 Configuration

### Auto-Block Rules (Example)
```sql
-- Block after 50 threats in 1 hour (permanent)
INSERT INTO auto_block_rules (name, min_threat_count, window_minutes, severity_threshold)
VALUES ('High threat volume', 50, 60, 'high');

-- Block after 10 critical threats in 30 min (temporary 1 hour)
INSERT INTO auto_block_rules (name, min_threat_count, window_minutes, block_duration_minutes, severity_threshold)
VALUES ('Critical burst', 10, 30, 60, 'critical');
```

### APK Signature Verification
1. Compute SHA-256 of release certificate:
   ```bash
   apksigner verify --print-certs app-release.apk | grep "SHA-256:"
   ```
2. Add to `KNOWN_APK_HASHES`:
   ```
   com.sofia.companion=a1b2c3d4e5f6...,f6e5d4c3b2a1...
   ```

## 📊 Monitoring

### Key Metrics (Prometheus)
- `http_requests_total` - Request counter
- `http_request_duration_seconds` - Latency histogram
- `active_sessions` - Current sessions
- `dau_total` - Daily active users
- `threat_events_total` - Threat counter
- `ip_blocks_active` - Active IP blocks
- `db_connections_active` - DB pool usage
- `redis_memory_used_bytes` - Redis memory

### Alert Rules
| Alert | Condition | Severity |
|-------|-----------|----------|
| API Down | `/health` non-200 for 2min | Critical |
| High Threat Rate | >50 threats/min for 5min | Warning |
| Auto-Block Spike | >20 auto-blocks/hour | Warning |
| DB Pool Exhausted | >90% for 5min | Critical |
| Redis Memory High | >85% for 10min | Warning |

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Run tests (`pytest tests/ -v`)
4. Run linting (`ruff check . && mypy .`)
5. Commit changes (`git commit -m 'Add amazing feature'`)
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Related Repositories

- **sofia-public** — Android app, UI assets, build scripts (public)
- **sofia-backend** — This repository (private)