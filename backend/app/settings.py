"""Settings from environment variables (or backend/.env)."""
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def _load_dotenv() -> None:
    env = BASE_DIR / ".env"
    if not env.exists():
        return
    for line in env.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


_load_dotenv()

DATABASE_URL = os.environ.get("DATABASE_URL", f"sqlite:///{BASE_DIR / 'data' / 'tnc.db'}")
UPLOAD_DIR = Path(os.environ.get("UPLOAD_DIR", BASE_DIR / "data" / "uploads"))
# Server-side key for Places API (New) and Maps Static API. Empty = demo mode.
GOOGLE_MAPS_API_KEY = os.environ.get("GOOGLE_MAPS_API_KEY", "").strip()
# "off" skips loading the model (demo answers only).
CLIP_MODEL = os.environ.get("CLIP_MODEL", "MobileCLIP2-S0")
CLIP_PRETRAINED = os.environ.get("CLIP_PRETRAINED", "dfndr2b")
CORS_ORIGINS = [o.strip() for o in os.environ.get("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",") if o.strip()]
SESSION_DAYS = int(os.environ.get("SESSION_DAYS", "30"))
MAX_UPLOAD_BYTES = 4 * 1024 * 1024
