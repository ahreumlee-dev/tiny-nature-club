"""Accounts: sign up, log in, log out, current user. Passwords use scrypt; sessions are bearer tokens."""
import hashlib
import hmac
import re
import secrets
from datetime import timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, Header, HTTPException, status
from pydantic import BaseModel, Field
from sqlmodel import Session, select

from . import settings
from .db import AuthToken, User, get_session, utcnow

router = APIRouter(prefix="/api/auth", tags=["auth"])

USERNAME_RE = re.compile(r"^[a-z0-9_]{3,32}$")
_SCRYPT = dict(n=2**14, r=8, p=1, dklen=32)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, **_SCRYPT)
    return f"scrypt${salt.hex()}${digest.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        _, salt_hex, digest_hex = stored.split("$")
    except ValueError:
        return False
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt_hex), **_SCRYPT)
    return hmac.compare_digest(digest.hex(), digest_hex)


def _token_hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def issue_token(session: Session, user: User) -> str:
    token = secrets.token_urlsafe(32)
    session.add(AuthToken(token_hash=_token_hash(token), user_id=user.id, expires_at=utcnow() + timedelta(days=settings.SESSION_DAYS)))
    session.commit()
    return token


def current_user(
    session: Annotated[Session, Depends(get_session)],
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not signed in")
    row = session.get(AuthToken, _token_hash(authorization[7:].strip()))
    if not row or row.expires_at.replace(tzinfo=None) < utcnow().replace(tzinfo=None):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Session expired, please log in again")
    user = session.get(User, row.user_id)
    if not user:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not signed in")
    return user


CurrentUser = Annotated[User, Depends(current_user)]
DB = Annotated[Session, Depends(get_session)]


class SignupIn(BaseModel):
    username: str = Field(min_length=3, max_length=32)
    password: str = Field(min_length=8, max_length=128)
    display_name: str | None = Field(default=None, max_length=40)


class LoginIn(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    display_name: str
    companion_kind: str
    companion_name: str
    tokens: int
    streak: int
    best_streak: int


class AuthOut(BaseModel):
    token: str
    user: UserOut


def user_out(u: User) -> UserOut:
    # Read attributes one by one: after a commit the row is expired and model_dump() would be empty.
    return UserOut(**{name: getattr(u, name) for name in UserOut.model_fields})


@router.post("/signup", response_model=AuthOut, status_code=201)
def signup(body: SignupIn, session: DB):
    username = body.username.strip().lower()
    if not USERNAME_RE.match(username):
        raise HTTPException(422, "Usernames use 3–32 lowercase letters, numbers or _")
    if session.exec(select(User).where(User.username == username)).first():
        raise HTTPException(409, "That username is taken")
    user = User(username=username, display_name=(body.display_name or username).strip(), password_hash=hash_password(body.password))
    session.add(user)
    session.commit()
    session.refresh(user)
    return AuthOut(token=issue_token(session, user), user=user_out(user))


@router.post("/login", response_model=AuthOut)
def login(body: LoginIn, session: DB):
    user = session.exec(select(User).where(User.username == body.username.strip().lower())).first()
    if not user or not verify_password(body.password, user.password_hash):
        raise HTTPException(401, "Wrong username or password")
    return AuthOut(token=issue_token(session, user), user=user_out(user))


@router.post("/logout", status_code=204)
def logout(session: DB, authorization: Annotated[str | None, Header()] = None):
    if authorization and authorization.lower().startswith("bearer "):
        row = session.get(AuthToken, _token_hash(authorization[7:].strip()))
        if row:
            session.delete(row)
            session.commit()


@router.get("/me", response_model=UserOut)
def me(user: CurrentUser):
    return user_out(user)
