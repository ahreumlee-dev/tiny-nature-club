import os
import tempfile
from pathlib import Path

import pytest

# Isolated database and uploads; no Google key; model off unless RUN_MODEL_TESTS=1.
_tmp = Path(tempfile.mkdtemp(prefix="tnc-test-"))
os.environ["DATABASE_URL"] = f"sqlite:///{_tmp / 'test.db'}"
os.environ["UPLOAD_DIR"] = str(_tmp / "uploads")
os.environ["GOOGLE_MAPS_API_KEY"] = ""
if os.environ.get("RUN_MODEL_TESTS") != "1":
    os.environ["CLIP_MODEL"] = "off"

from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402


@pytest.fixture()
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture()
def auth(client):
    import secrets

    name = "u_" + secrets.token_hex(4)
    r = client.post("/api/auth/signup", json={"username": name, "password": "correct-horse-1"})
    assert r.status_code == 201, r.text
    return {"Authorization": f"Bearer {r.json()['token']}"}, name
