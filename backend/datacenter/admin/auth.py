"""Admin Authentication - JWT RS256 + Argon2id + TOTP"""

import os
import secrets
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
from uuid import UUID

import jwt
from passlib.context import CryptContext
import pyotp
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa

from datacenter.models import AdminUser
from datacenter.database import get_db_session
from datacenter.redis_client import create_admin_session, get_admin_session, delete_admin_session


# Password hashing
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

# JWT Configuration
JWT_ALGORITHM = "RS256"
JWT_ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES", "480"))  # 8 hours
JWT_REFRESH_TOKEN_EXPIRE_DAYS = int(os.getenv("JWT_REFRESH_TOKEN_EXPIRE_DAYS", "30"))

# Load or generate RSA keys
_private_key: Optional[rsa.RSAPrivateKey] = None
_public_key: Optional[rsa.RSAPublicKey] = None


def _load_or_generate_keys() -> tuple[rsa.RSAPrivateKey, rsa.RSAPublicKey]:
    """Load RSA keys from environment or generate new ones"""
    global _private_key, _public_key

    if _private_key and _public_key:
        return _private_key, _public_key

    private_key_pem = os.getenv("JWT_PRIVATE_KEY")
    public_key_pem = os.getenv("JWT_PUBLIC_KEY")

    if private_key_pem and public_key_pem:
        _private_key = serialization.load_pem_private_key(
            private_key_pem.encode(), password=None
        )
        _public_key = serialization.load_pem_public_key(
            public_key_pem.encode()
        )
    else:
        # Generate new keys (for development only)
        _private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        _public_key = _private_key.public_key()

        # Log warning in production
        if os.getenv("ENVIRONMENT") == "production":
            import logging
            logging.warning("Using auto-generated JWT keys! Set JWT_PRIVATE_KEY and JWT_PUBLIC_KEY in production.")

    return _private_key, _public_key


def get_private_key() -> rsa.RSAPrivateKey:
    return _load_or_generate_keys()[0]


def get_public_key() -> rsa.RSAPublicKey:
    return _load_or_generate_keys()[1]


def get_private_key_pem() -> str:
    """Get private key as PEM string"""
    key = get_private_key()
    return key.private_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PrivateFormat.PKCS8,
        encryption_algorithm=serialization.NoEncryption(),
    ).decode()


def get_public_key_pem() -> str:
    """Get public key as PEM string"""
    key = get_public_key()
    return key.public_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PublicFormat.SubjectPublicKeyInfo,
    ).decode()


# ========== Password Functions ==========

def hash_password(password: str) -> str:
    """Hash password with Argon2id"""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify password against hash"""
    return pwd_context.verify(plain_password, hashed_password)


# ========== TOTP Functions ==========

def generate_totp_secret() -> str:
    """Generate new TOTP secret"""
    return pyotp.random_base32()


def get_totp_uri(email: str, secret: str, issuer: str = "Sofia Datacenter") -> str:
    """Get TOTP provisioning URI for QR code"""
    totp = pyotp.TOTP(secret)
    return totp.provisioning_uri(name=email, issuer_name=issuer)


def verify_totp(secret: str, token: str, window: int = 1) -> bool:
    """Verify TOTP token"""
    totp = pyotp.TOTP(secret)
    return totp.verify(token, valid_window=window)


# ========== JWT Functions ==========

def create_access_token(data: Dict[str, Any], expires_delta: Optional[timedelta] = None) -> str:
    """Create JWT access token"""
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=JWT_ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire, "type": "access"})
    private_key = get_private_key()
    return jwt.encode(to_encode, private_key, algorithm=JWT_ALGORITHM)


def create_refresh_token(data: Dict[str, Any], expires_delta: Optional[timedelta] = None) -> str:
    """Create JWT refresh token"""
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(days=JWT_REFRESH_TOKEN_EXPIRE_DAYS))
    to_encode.update({"exp": expire, "type": "refresh"})
    private_key = get_private_key()
    return jwt.encode(to_encode, private_key, algorithm=JWT_ALGORITHM)


def decode_token(token: str) -> Dict[str, Any]:
    """Decode and validate JWT token"""
    public_key = get_public_key()
    return jwt.decode(token, public_key, algorithms=[JWT_ALGORITHM])


def refresh_access_token(refresh_token: str) -> Optional[str]:
    """Create new access token from refresh token"""
    try:
        payload = decode_token(refresh_token)
        if payload.get("type") != "refresh":
            return None
        # Create new access token with same claims
        new_data = {k: v for k, v in payload.items() if k not in ("exp", "type")}
        return create_access_token(new_data)
    except jwt.PyJWTError:
        return None


# ========== Admin User Management ==========

async def create_admin_user(
    email: str,
    password: str,
    name: Optional[str] = None,
    role: str = "admin",
    require_totp: bool = True,
) -> AdminUser:
    """Create new admin user"""
    async with get_db_session() as db:
        # Check if email exists
        from sqlalchemy import select
        stmt = select(AdminUser).where(AdminUser.email == email)
        result = await db.execute(stmt)
        if result.scalar_one_or_none():
            raise ValueError("Email already registered")

        totp_secret = generate_totp_secret() if require_totp else None

        admin = AdminUser(
            email=email,
            password_hash=hash_password(password),
            name=name,
            role=role,
            totp_secret=totp_secret,
        )
        db.add(admin)
        await db.commit()
        await db.refresh(admin)
        return admin


async def authenticate_admin(email: str, password: str, totp: Optional[str] = None) -> Optional[AdminUser]:
    """Authenticate admin user"""
    async with get_db_session() as db:
        from sqlalchemy import select
        stmt = select(AdminUser).where(AdminUser.email == email, AdminUser.is_active == True)
        result = await db.execute(stmt)
        admin = result.scalar_one_or_none()

        if not admin:
            return None

        if not verify_password(password, admin.password_hash):
            return None

        # Verify TOTP if configured
        if admin.totp_secret:
            if not totp:
                return None  # TOTP required
            if not verify_totp(admin.totp_secret, totp):
                return None

        # Update last login
        admin.last_login_at = datetime.utcnow()
        await db.commit()

        return admin


async def get_admin_by_id(admin_id: UUID) -> Optional[AdminUser]:
    """Get admin user by ID"""
    async with get_db_session() as db:
        from sqlalchemy import select
        stmt = select(AdminUser).where(AdminUser.id == admin_id)
        result = await db.execute(stmt)
        return result.scalar_one_or_none()


# ========== Session Management ==========

async def create_admin_tokens(admin: AdminUser) -> Dict[str, str]:
    """Create access and refresh tokens for admin"""
    data = {"sub": str(admin.id), "email": admin.email, "role": admin.role}
    access_token = create_access_token(data)
    refresh_token = create_refresh_token(data)

    # Store session in Redis
    await create_admin_session(access_token, str(admin.id))

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
    }


async def validate_admin_token(token: str) -> Optional[Dict[str, Any]]:
    """Validate admin access token"""
    try:
        payload = decode_token(token)
        if payload.get("type") != "access":
            return None

        # Check Redis session
        admin_id = await get_admin_session(token)
        if not admin_id or admin_id != payload.get("sub"):
            return None

        return payload
    except jwt.PyJWTError:
        return None


async def revoke_admin_token(token: str) -> None:
    """Revoke admin token (logout)"""
    await delete_admin_session(token)


async def revoke_all_admin_tokens(admin_id: UUID) -> None:
    """Revoke all tokens for an admin (password change, etc.)"""
    # In production, use a token blacklist or version counter
    pass