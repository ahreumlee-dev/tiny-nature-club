"""Database models and engine (SQLite by default; any SQLAlchemy URL works, e.g. Postgres)."""
from datetime import datetime, timezone
from typing import Iterator, Optional

from sqlalchemy import JSON, Column
from sqlmodel import Field, Session, SQLModel, create_engine

from . import settings


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True, max_length=32)
    display_name: str = Field(max_length=40)
    password_hash: str
    created_at: datetime = Field(default_factory=utcnow)
    # Companion and habit stats, mirrored from progress so they can be queried directly.
    companion_kind: str = Field(default="fox", max_length=16)
    companion_name: str = Field(default="Pip", max_length=16)
    has_pet: bool = True
    tokens: int = 0
    streak: int = 0
    best_streak: int = 0


class AuthToken(SQLModel, table=True):
    """Bearer session. Only a SHA-256 of the token is stored."""

    token_hash: str = Field(primary_key=True)
    user_id: int = Field(foreign_key="user.id", index=True)
    created_at: datetime = Field(default_factory=utcnow)
    expires_at: datetime


class Progress(SQLModel, table=True):
    """The app's saved state for a user (quest, posts, closet, milestones…)."""

    user_id: int = Field(foreign_key="user.id", primary_key=True)
    data: dict = Field(default_factory=dict, sa_column=Column(JSON, nullable=False))
    updated_at: datetime = Field(default_factory=utcnow)


class Photo(SQLModel, table=True):
    id: str = Field(primary_key=True)
    user_id: int = Field(foreign_key="user.id", index=True)
    filename: str
    created_at: datetime = Field(default_factory=utcnow)


def make_engine(url: str = settings.DATABASE_URL):
    if url.startswith("sqlite:///"):
        from pathlib import Path

        path = url.removeprefix("sqlite:///")
        if path != ":memory:":
            Path(path).parent.mkdir(parents=True, exist_ok=True)
        return create_engine(url, connect_args={"check_same_thread": False})
    return create_engine(url, pool_pre_ping=True)


engine = make_engine()


def init_db(eng=None) -> None:
    SQLModel.metadata.create_all(eng or engine)


def get_session() -> Iterator[Session]:
    with Session(engine) as session:
        yield session
