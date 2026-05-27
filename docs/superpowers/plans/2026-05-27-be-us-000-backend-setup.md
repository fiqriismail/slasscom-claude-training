# BE-US-000 Backend Project Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bootstrap the TinyPM FastAPI backend with full project structure, core infrastructure, SQLModel data models, Alembic migrations, testing infrastructure, and Dockerfile — the foundation every feature story builds on.

**Architecture:** Vertical slice architecture under `backend/app/features/` with a thin `core/` layer for shared infrastructure (DB session, JWT, config, dependencies). Each slice owns its own router, service, schemas, and models. Alembic manages all schema migrations; SQLModel unifies ORM and Pydantic schemas.

**Tech Stack:** Python 3.13, FastAPI 0.115+, SQLModel, asyncpg, Alembic, pydantic-settings, uv, pytest + pytest-asyncio + httpx + factory-boy, aiosqlite (test DB), Docker

---

## File Map

### New files to create

```
backend/
├── pyproject.toml
├── alembic.ini
├── Dockerfile
├── .env.example
├── README.md
├── app/
│   ├── __init__.py
│   ├── main.py
│   └── core/
│       ├── __init__.py
│       ├── config.py
│       ├── database.py
│       ├── security.py
│       └── dependencies.py
│   └── features/
│       ├── __init__.py
│       ├── auth/
│       │   ├── __init__.py
│       │   ├── router.py
│       │   ├── service.py
│       │   └── schemas.py
│       ├── users/
│       │   ├── __init__.py
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py
│       ├── workspace/
│       │   ├── __init__.py
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py
│       ├── projects/
│       │   ├── __init__.py
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py
│       ├── tasks/
│       │   ├── __init__.py
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py
│       ├── comments/
│       │   ├── __init__.py
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py
│       ├── notifications/
│       │   ├── __init__.py
│       │   └── service.py
│       └── billing/
│           ├── __init__.py
│           ├── router.py
│           ├── service.py
│           └── schemas.py
├── migrations/
│   ├── env.py
│   ├── script.py.mako
│   └── versions/  (empty — first migration generated in Task 8)
└── tests/
    ├── __init__.py
    ├── conftest.py
    └── factories.py
```

---

## Task 1: Monorepo Root + uv Project Initialisation

**Files:**
- Create: `backend/pyproject.toml`
- Create: `backend/.env.example`
- Create: `.gitignore` (monorepo root)
- Create: `README.md` (monorepo root)

- [ ] **Step 1: Create the monorepo directory layout**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM
mkdir -p backend frontend
```

- [ ] **Step 2: Initialise the uv project inside `backend/`**

```bash
cd backend
uv init --no-workspace
```

This creates `pyproject.toml` and `hello.py`. Remove the hello.py stub:

```bash
rm -f hello.py
```

- [ ] **Step 3: Replace `pyproject.toml` with the full project definition**

```toml
# backend/pyproject.toml
[project]
name = "tinypm-backend"
version = "0.1.0"
requires-python = ">=3.13"
dependencies = [
    "fastapi>=0.115",
    "uvicorn[standard]",
    "sqlmodel",
    "asyncpg",
    "alembic",
    "pydantic-settings",
    "python-jose[cryptography]",
    "passlib[bcrypt]",
    "httpx",
    "python-multipart",
]

[dependency-groups]
dev = [
    "pytest",
    "pytest-asyncio",
    "factory-boy",
    "aiosqlite",
    "httpx",
]

[tool.pytest.ini_options]
asyncio_mode = "auto"
testpaths = ["tests"]
```

- [ ] **Step 4: Install all dependencies**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
uv sync
```

Expected output: `Resolved N packages` with no errors. A `.venv/` and `uv.lock` file appear.

- [ ] **Step 5: Create `.env.example`**

```ini
# backend/.env.example
# Database
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/tinypm

# JWT
JWT_SECRET=dev-secret-minimum-32-characters-long
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7

# Email
EMAIL_PROVIDER=console
EMAIL_API_KEY=
EMAIL_FROM=hello@tinypm.io

# Payment (placeholder — not active in v1.0)
PAYMENT_PROVIDER=stripe
PAYMENT_WEBHOOK_SECRET=

# App
FRONTEND_URL=http://localhost:3000
ENVIRONMENT=development
```

- [ ] **Step 6: Create monorepo root `.gitignore`**

```gitignore
# Python
__pycache__/
*.pyc
*.pyo
.venv/
*.egg-info/
dist/
build/
.pytest_cache/

# Environment
.env
*.env.local

# IDE
.idea/
.vscode/
*.swp
.DS_Store

# Node / Frontend
node_modules/
.next/
.turbo/
pnpm-lock.yaml

# uv
uv.lock
```

Wait — `uv.lock` should **not** be gitignored (it must be committed). Remove that line from .gitignore:

```gitignore
# Python
__pycache__/
*.pyc
*.pyo
.venv/
*.egg-info/
dist/
build/
.pytest_cache/

# Environment
.env
*.env.local

# IDE
.idea/
.vscode/
*.swp
.DS_Store

# Node / Frontend
node_modules/
.next/
.turbo/
```

- [ ] **Step 7: Create root `README.md`**

```markdown
# TinyPM

A lightweight project management tool — FastAPI backend + Next.js frontend.

## Repositories

| Layer | Directory | Docs |
|-------|-----------|------|
| Backend | `backend/` | [backend/README.md](backend/README.md) |
| Frontend | `frontend/` | [frontend/README.md](frontend/README.md) |

## Quick Start

```bash
# Backend
cd backend && cp .env.example .env && uv sync && uv run alembic upgrade head && uv run uvicorn app.main:app --reload

# Frontend
cd frontend && cp .env.example .env.local && pnpm install && pnpm dev
```
```

- [ ] **Step 8: Commit**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM
git init
git add .gitignore README.md backend/pyproject.toml backend/uv.lock backend/.env.example
git commit -m "chore: initialise monorepo with uv backend project"
```

---

## Task 2: Core Package Structure + `__init__.py` files

**Files:**
- Create: `backend/app/__init__.py`
- Create: `backend/app/core/__init__.py`
- Create: `backend/app/features/__init__.py`
- Create: `backend/app/features/{auth,users,workspace,projects,tasks,comments,notifications,billing}/__init__.py`
- Create: `backend/migrations/versions/.gitkeep`
- Create: `backend/tests/__init__.py`

- [ ] **Step 1: Create all directories and empty `__init__.py` files**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend

# Core app
mkdir -p app/core
mkdir -p app/features/auth
mkdir -p app/features/users
mkdir -p app/features/workspace
mkdir -p app/features/projects
mkdir -p app/features/tasks
mkdir -p app/features/comments
mkdir -p app/features/notifications
mkdir -p app/features/billing
mkdir -p migrations/versions
mkdir -p tests

# __init__.py files
touch app/__init__.py
touch app/core/__init__.py
touch app/features/__init__.py
touch app/features/auth/__init__.py
touch app/features/users/__init__.py
touch app/features/workspace/__init__.py
touch app/features/projects/__init__.py
touch app/features/tasks/__init__.py
touch app/features/comments/__init__.py
touch app/features/notifications/__init__.py
touch app/features/billing/__init__.py
touch migrations/versions/.gitkeep
touch tests/__init__.py
```

- [ ] **Step 2: Verify the structure looks correct**

```bash
find /Users/fiqriismail/Playground/Trainings/TinyPM/backend -type d | sort
```

Expected output — should include all 8 feature slice directories plus `core/`, `migrations/versions/`, `tests/`.

- [ ] **Step 3: Commit**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM
git add backend/
git commit -m "chore: create backend package structure and __init__.py files"
```

---

## Task 3: `core/config.py` — Settings

**Files:**
- Create: `backend/app/core/config.py`

- [ ] **Step 1: Write `core/config.py`**

```python
# backend/app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    # Database
    database_url: str

    # JWT
    jwt_secret: str
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7

    # Email
    email_provider: str = "console"
    email_api_key: str = ""
    email_from: str = "hello@tinypm.io"

    # Payment
    payment_provider: str = "stripe"
    payment_webhook_secret: str = ""

    # App
    frontend_url: str = "http://localhost:3000"
    environment: str = "development"


settings = Settings()
```

- [ ] **Step 2: Verify it loads without errors using a test env**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="postgresql+asyncpg://x:x@localhost/x" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run python -c "from app.core.config import settings; print(settings.jwt_algorithm)"
```

Expected output: `HS256`

- [ ] **Step 3: Commit**

```bash
git add backend/app/core/config.py
git commit -m "feat: add pydantic-settings config module"
```

---

## Task 4: `core/security.py` — JWT + Password Hashing

**Files:**
- Create: `backend/app/core/security.py`
- Create: `backend/tests/test_security.py`

- [ ] **Step 1: Write the failing tests**

```python
# backend/tests/test_security.py
import pytest
from datetime import timedelta
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    verify_token,
)


def test_hash_password_returns_different_string():
    hashed = hash_password("mysecret")
    assert hashed != "mysecret"
    assert len(hashed) > 20


def test_verify_password_correct():
    hashed = hash_password("mysecret")
    assert verify_password("mysecret", hashed) is True


def test_verify_password_wrong():
    hashed = hash_password("mysecret")
    assert verify_password("wrongpass", hashed) is False


def test_create_access_token_contains_sub():
    token = create_access_token(subject="user-123")
    payload = verify_token(token)
    assert payload["sub"] == "user-123"


def test_create_access_token_custom_expiry():
    token = create_access_token(subject="user-123", expires_delta=timedelta(minutes=5))
    payload = verify_token(token)
    assert payload["sub"] == "user-123"


def test_create_refresh_token_contains_sub_and_jti():
    token = create_refresh_token(subject="user-123")
    payload = verify_token(token)
    assert payload["sub"] == "user-123"
    assert "jti" in payload


def test_verify_token_invalid_raises():
    with pytest.raises(Exception):
        verify_token("not.a.real.token")
```

- [ ] **Step 2: Run tests — verify they all FAIL**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest tests/test_security.py -v
```

Expected: `ImportError` or `ModuleNotFoundError` — functions don't exist yet.

- [ ] **Step 3: Write `core/security.py`**

```python
# backend/app/core/security.py
from datetime import datetime, timedelta, timezone
from uuid import uuid4

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import settings

_pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(plain: str) -> str:
    return _pwd_context.hash(plain)


def verify_password(plain: str, hashed: str) -> bool:
    return _pwd_context.verify(plain, hashed)


def create_access_token(
    subject: str,
    extra_claims: dict | None = None,
    expires_delta: timedelta | None = None,
) -> str:
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=settings.access_token_expire_minutes)
    )
    payload = {"sub": subject, "exp": expire, "type": "access"}
    if extra_claims:
        payload.update(extra_claims)
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def create_refresh_token(subject: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(
        days=settings.refresh_token_expire_days
    )
    payload = {
        "sub": subject,
        "exp": expire,
        "jti": str(uuid4()),
        "type": "refresh",
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def verify_token(token: str) -> dict:
    try:
        return jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
    except JWTError as exc:
        raise ValueError(f"Invalid token: {exc}") from exc
```

- [ ] **Step 4: Run tests — verify they all PASS**

```bash
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest tests/test_security.py -v
```

Expected: `7 passed`

- [ ] **Step 5: Commit**

```bash
git add backend/app/core/security.py backend/tests/test_security.py
git commit -m "feat: add JWT and password hashing utilities"
```

---

## Task 5: SQLModel Data Models

**Files:**
- Create: `backend/app/features/users/models.py`
- Create: `backend/app/features/workspace/models.py`
- Create: `backend/app/features/projects/models.py`
- Create: `backend/app/features/tasks/models.py`
- Create: `backend/app/features/comments/models.py`
- Create: `backend/tests/test_models.py`

- [ ] **Step 1: Write `users/models.py`**

```python
# backend/app/features/users/models.py
from datetime import datetime
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class User(SQLModel, table=True):
    __tablename__ = "user"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    email: str = Field(unique=True, index=True, max_length=255)
    hashed_password: str
    name: str = Field(max_length=100)
    email_verified: bool = False
    notifications_enabled: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

- [ ] **Step 2: Write `workspace/models.py`**

```python
# backend/app/features/workspace/models.py
from datetime import datetime
from enum import Enum
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class Plan(str, Enum):
    free = "free"
    starter = "starter"
    pro = "pro"


class Role(str, Enum):
    admin = "admin"
    member = "member"


class Workspace(SQLModel, table=True):
    __tablename__ = "workspace"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    name: str = Field(max_length=100)
    slug: str = Field(unique=True, index=True, max_length=50)
    plan: Plan = Plan.free
    owner_id: UUID = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)


class Member(SQLModel, table=True):
    __tablename__ = "member"

    workspace_id: UUID = Field(foreign_key="workspace.id", primary_key=True)
    user_id: UUID = Field(foreign_key="user.id", primary_key=True)
    role: Role = Role.member
    joined_at: datetime = Field(default_factory=datetime.utcnow)


class Invitation(SQLModel, table=True):
    __tablename__ = "invitation"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    workspace_id: UUID = Field(foreign_key="workspace.id")
    email: str = Field(index=True)
    token: str = Field(unique=True, index=True)
    expires_at: datetime
    accepted_at: datetime | None = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

- [ ] **Step 3: Write `projects/models.py`**

```python
# backend/app/features/projects/models.py
from datetime import datetime
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class Project(SQLModel, table=True):
    __tablename__ = "project"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    workspace_id: UUID = Field(foreign_key="workspace.id", index=True)
    name: str = Field(max_length=100)
    description: str | None = Field(default=None, max_length=500)
    colour: str = Field(default="#6366f1", max_length=7)
    icon: str | None = Field(default=None, max_length=10)
    is_archived: bool = False
    created_by: UUID = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

- [ ] **Step 4: Write `tasks/models.py`**

```python
# backend/app/features/tasks/models.py
from datetime import date, datetime
from enum import Enum
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class TaskStatus(str, Enum):
    todo = "todo"
    in_progress = "in_progress"
    done = "done"


class Task(SQLModel, table=True):
    __tablename__ = "task"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    project_id: UUID = Field(foreign_key="project.id", index=True)
    title: str = Field(max_length=255)
    description: str | None = Field(default=None, max_length=5000)
    status: TaskStatus = TaskStatus.todo
    assignee_id: UUID | None = Field(default=None, foreign_key="user.id", index=True)
    due_date: date | None = None
    created_by: UUID = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

- [ ] **Step 5: Write `comments/models.py`**

```python
# backend/app/features/comments/models.py
from datetime import datetime
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class Comment(SQLModel, table=True):
    __tablename__ = "comment"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    task_id: UUID = Field(foreign_key="task.id", index=True)
    author_id: UUID = Field(foreign_key="user.id")
    body: str = Field(max_length=5000)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    edited_at: datetime | None = None
```

- [ ] **Step 6: Write failing model tests**

```python
# backend/tests/test_models.py
import pytest
from uuid import UUID
from app.features.users.models import User
from app.features.workspace.models import Workspace, Member, Invitation, Plan, Role
from app.features.projects.models import Project
from app.features.tasks.models import Task, TaskStatus
from app.features.comments.models import Comment


def test_user_model_defaults():
    u = User(email="a@b.com", hashed_password="x", name="Alice")
    assert isinstance(u.id, UUID)
    assert u.email_verified is False
    assert u.notifications_enabled is True


def test_workspace_model_defaults():
    from uuid import uuid4
    w = Workspace(name="Acme", slug="acme", owner_id=uuid4())
    assert w.plan == Plan.free
    assert isinstance(w.id, UUID)


def test_member_role_defaults():
    from uuid import uuid4
    m = Member(workspace_id=uuid4(), user_id=uuid4())
    assert m.role == Role.member


def test_task_status_defaults():
    from uuid import uuid4
    t = Task(project_id=uuid4(), title="Do something", created_by=uuid4())
    assert t.status == TaskStatus.todo
    assert t.assignee_id is None
    assert t.due_date is None


def test_comment_model():
    from uuid import uuid4
    c = Comment(task_id=uuid4(), author_id=uuid4(), body="Hello")
    assert isinstance(c.id, UUID)
    assert c.edited_at is None
```

- [ ] **Step 7: Run tests — verify PASS**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest tests/test_models.py -v
```

Expected: `5 passed`

- [ ] **Step 8: Commit**

```bash
git add backend/app/features/users/models.py \
        backend/app/features/workspace/models.py \
        backend/app/features/projects/models.py \
        backend/app/features/tasks/models.py \
        backend/app/features/comments/models.py \
        backend/tests/test_models.py
git commit -m "feat: define all SQLModel data models"
```

---

## Task 6: `core/database.py` — Async DB Engine + Session

**Files:**
- Create: `backend/app/core/database.py`

- [ ] **Step 1: Write `core/database.py`**

```python
# backend/app/core/database.py
from collections.abc import AsyncGenerator

from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from sqlmodel import SQLModel

from app.core.config import settings

engine = create_async_engine(
    settings.database_url,
    pool_pre_ping=True,
    # Use smaller pool for SQLite in tests; PostgreSQL gets defaults
    **({} if "postgresql" in settings.database_url else {"connect_args": {"check_same_thread": False}}),
)

AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session


async def create_all_tables() -> None:
    """Create all tables — used in tests only."""
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
```

- [ ] **Step 2: Verify import works**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run python -c "from app.core.database import get_db; print('OK')"
```

Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add backend/app/core/database.py
git commit -m "feat: add async database engine and session factory"
```

---

## Task 7: `core/dependencies.py` — Auth Dependencies

**Files:**
- Create: `backend/app/core/dependencies.py`

- [ ] **Step 1: Write `core/dependencies.py`**

```python
# backend/app/core/dependencies.py
from uuid import UUID

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import select

from app.core.database import get_db
from app.core.security import verify_token
from app.features.users.models import User
from app.features.workspace.models import Member, Role

_bearer = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(_bearer),
    db: AsyncSession = Depends(get_db),
) -> User:
    token = credentials.credentials
    try:
        payload = verify_token(token)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )

    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token payload")

    result = await db.execute(select(User).where(User.id == UUID(user_id)))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user


async def require_admin(
    workspace_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> Member:
    result = await db.execute(
        select(Member).where(
            Member.workspace_id == workspace_id,
            Member.user_id == current_user.id,
        )
    )
    member = result.scalar_one_or_none()
    if not member or member.role != Role.admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required")
    return member


async def get_workspace_member(
    workspace_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> Member:
    result = await db.execute(
        select(Member).where(
            Member.workspace_id == workspace_id,
            Member.user_id == current_user.id,
        )
    )
    member = result.scalar_one_or_none()
    if not member:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not a member of this workspace")
    return member
```

- [ ] **Step 2: Verify import works**

```bash
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run python -c "from app.core.dependencies import get_current_user, require_admin, get_workspace_member; print('OK')"
```

Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add backend/app/core/dependencies.py
git commit -m "feat: add auth and workspace membership dependencies"
```

---

## Task 8: Feature Slice Stubs (Routers, Services, Schemas)

**Files:**
- Create stub files for all 8 feature slices (see list below)

These are intentional stubs — real logic comes in feature stories BE-US-001+. Each router, service, and schema must be importable with no errors.

- [ ] **Step 1: Write `features/auth/schemas.py`**

```python
# backend/app/features/auth/schemas.py
from pydantic import BaseModel


class LoginRequest(BaseModel):
    email: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class RefreshRequest(BaseModel):
    refresh_token: str
```

- [ ] **Step 2: Write `features/auth/service.py`**

```python
# backend/app/features/auth/service.py
# Stub — implemented in BE-US-002
```

- [ ] **Step 3: Write `features/auth/router.py`**

```python
# backend/app/features/auth/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-001 and BE-US-002
```

- [ ] **Step 4: Write `features/users/schemas.py`**

```python
# backend/app/features/users/schemas.py
from uuid import UUID
from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: str
    password: str
    name: str
    workspace_name: str


class UserResponse(BaseModel):
    id: UUID
    email: str
    name: str
    email_verified: bool
    notifications_enabled: bool

    model_config = {"from_attributes": True}


class UserUpdate(BaseModel):
    name: str | None = None
    password: str | None = None
    notifications_enabled: bool | None = None
```

- [ ] **Step 5: Write `features/users/service.py`**

```python
# backend/app/features/users/service.py
# Stub — implemented in BE-US-001 and BE-US-005
```

- [ ] **Step 6: Write `features/users/router.py`**

```python
# backend/app/features/users/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-001 and BE-US-005
```

- [ ] **Step 7: Write `features/workspace/schemas.py`**

```python
# backend/app/features/workspace/schemas.py
from uuid import UUID
from pydantic import BaseModel
from app.features.workspace.models import Role, Plan


class WorkspaceResponse(BaseModel):
    id: UUID
    name: str
    slug: str
    plan: Plan

    model_config = {"from_attributes": True}


class WorkspaceUpdate(BaseModel):
    name: str | None = None


class MemberResponse(BaseModel):
    user_id: UUID
    role: Role
    joined_at: str

    model_config = {"from_attributes": True}


class InviteRequest(BaseModel):
    email: str
```

- [ ] **Step 8: Write `features/workspace/service.py`**

```python
# backend/app/features/workspace/service.py
# Stub — implemented in BE-US-006 through BE-US-009
```

- [ ] **Step 9: Write `features/workspace/router.py`**

```python
# backend/app/features/workspace/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-006 through BE-US-009
```

- [ ] **Step 10: Write `features/projects/schemas.py`**

```python
# backend/app/features/projects/schemas.py
from uuid import UUID
from pydantic import BaseModel


class ProjectCreate(BaseModel):
    name: str
    description: str | None = None
    colour: str = "#6366f1"
    icon: str | None = None


class ProjectResponse(BaseModel):
    id: UUID
    workspace_id: UUID
    name: str
    description: str | None
    colour: str
    icon: str | None
    is_archived: bool

    model_config = {"from_attributes": True}


class ProjectUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    colour: str | None = None
    icon: str | None = None
```

- [ ] **Step 11: Write `features/projects/service.py`**

```python
# backend/app/features/projects/service.py
# Stub — implemented in BE-US-010 through BE-US-013
```

- [ ] **Step 12: Write `features/projects/router.py`**

```python
# backend/app/features/projects/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-010 through BE-US-013
```

- [ ] **Step 13: Write `features/tasks/schemas.py`**

```python
# backend/app/features/tasks/schemas.py
from datetime import date
from uuid import UUID
from pydantic import BaseModel
from app.features.tasks.models import TaskStatus


class TaskCreate(BaseModel):
    title: str
    description: str | None = None
    status: TaskStatus = TaskStatus.todo
    assignee_id: UUID | None = None
    due_date: date | None = None


class TaskResponse(BaseModel):
    id: UUID
    project_id: UUID
    title: str
    description: str | None
    status: TaskStatus
    assignee_id: UUID | None
    due_date: date | None

    model_config = {"from_attributes": True}


class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    status: TaskStatus | None = None
    assignee_id: UUID | None = None
    due_date: date | None = None
```

- [ ] **Step 14: Write `features/tasks/service.py`**

```python
# backend/app/features/tasks/service.py
# Stub — implemented in BE-US-014 through BE-US-021
```

- [ ] **Step 15: Write `features/tasks/router.py`**

```python
# backend/app/features/tasks/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-014 through BE-US-021
```

- [ ] **Step 16: Write `features/comments/schemas.py`**

```python
# backend/app/features/comments/schemas.py
from uuid import UUID
from pydantic import BaseModel


class CommentCreate(BaseModel):
    body: str


class CommentResponse(BaseModel):
    id: UUID
    task_id: UUID
    author_id: UUID
    body: str

    model_config = {"from_attributes": True}


class CommentUpdate(BaseModel):
    body: str
```

- [ ] **Step 17: Write `features/comments/service.py`**

```python
# backend/app/features/comments/service.py
# Stub — implemented in BE-US-022 and BE-US-023
```

- [ ] **Step 18: Write `features/comments/router.py`**

```python
# backend/app/features/comments/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-022 and BE-US-023
```

- [ ] **Step 19: Write `features/notifications/service.py`**

```python
# backend/app/features/notifications/service.py
# Stub — implemented in BE-US-024 through BE-US-026

async def send_task_assigned(task) -> None:
    """Send task-assigned email notification. Stub — implemented in BE-US-024."""
    pass


async def send_comment_added(comment, task) -> None:
    """Send comment-added email notification. Stub — implemented in BE-US-025."""
    pass


async def send_workspace_invite(invitation, workspace) -> None:
    """Send workspace invite email. Stub — implemented in BE-US-007."""
    pass
```

- [ ] **Step 20: Write `features/billing/schemas.py`**

```python
# backend/app/features/billing/schemas.py
from pydantic import BaseModel
from app.features.workspace.models import Plan


class BillingPlanResponse(BaseModel):
    plan: Plan
    projects_used: int
    projects_limit: int | None
    tasks_limit: int | None
    members_limit: int | None


class UpgradeRequest(BaseModel):
    plan: Plan
```

- [ ] **Step 21: Write `features/billing/service.py`**

```python
# backend/app/features/billing/service.py
from uuid import UUID
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

TIER_LIMITS = {
    "free":    {"projects": 2,    "tasks": 50,  "members": 10},
    "starter": {"projects": 15,   "tasks": 500, "members": 10},
    "pro":     {"projects": None, "tasks": None, "members": 10},
}


async def check_project_limit(db: AsyncSession, workspace_id: UUID) -> None:
    """Raises HTTP 402 if the workspace has reached its project limit. Stub — full impl in BE-US-029."""
    pass


async def check_task_limit(db: AsyncSession, project_id: UUID) -> None:
    """Raises HTTP 402 if the project has reached its task limit. Stub — full impl in BE-US-029."""
    pass
```

- [ ] **Step 22: Write `features/billing/router.py`**

```python
# backend/app/features/billing/router.py
from fastapi import APIRouter

router = APIRouter()
# Endpoints implemented in BE-US-027 through BE-US-030
```

- [ ] **Step 23: Commit**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM
git add backend/app/features/
git commit -m "feat: add all feature slice stub files (routers, services, schemas)"
```

---

## Task 9: `app/main.py` — FastAPI App Factory

**Files:**
- Create: `backend/app/main.py`
- Create: `backend/tests/test_main.py`

- [ ] **Step 1: Write failing test for the health endpoint**

```python
# backend/tests/test_main.py
import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport

from app.main import app
from app.core.database import create_all_tables, engine
from sqlmodel import SQLModel


@pytest_asyncio.fixture(scope="module", autouse=True)
async def setup_db():
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
    yield
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.drop_all)


@pytest.fixture
async def client():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac


async def test_health_endpoint(client):
    response = await client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


async def test_openapi_docs_accessible(client):
    response = await client.get("/docs")
    assert response.status_code == 200


async def test_redoc_accessible(client):
    response = await client.get("/redoc")
    assert response.status_code == 200
```

- [ ] **Step 2: Run — verify FAIL**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest tests/test_main.py -v
```

Expected: `ImportError` — `app.main` doesn't exist yet.

- [ ] **Step 3: Write `app/main.py`**

```python
# backend/app/main.py
import logging

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.features.auth.router import router as auth_router
from app.features.billing.router import router as billing_router
from app.features.comments.router import router as comments_router
from app.features.projects.router import router as projects_router
from app.features.tasks.router import router as tasks_router
from app.features.users.router import router as users_router
from app.features.workspace.router import router as workspace_router

logger = logging.getLogger(__name__)

app = FastAPI(
    title="TinyPM API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router,      prefix="/api/v1/auth",       tags=["auth"])
app.include_router(users_router,     prefix="/api/v1/users",      tags=["users"])
app.include_router(workspace_router, prefix="/api/v1/workspaces", tags=["workspace"])
app.include_router(projects_router,  prefix="/api/v1",            tags=["projects"])
app.include_router(tasks_router,     prefix="/api/v1",            tags=["tasks"])
app.include_router(comments_router,  prefix="/api/v1",            tags=["comments"])
app.include_router(billing_router,   prefix="/api/v1/billing",    tags=["billing"])


# Exception handlers
@app.exception_handler(RequestValidationError)
async def validation_handler(request, exc):
    return JSONResponse(status_code=422, content={"detail": exc.errors()})


@app.exception_handler(Exception)
async def unhandled_handler(request, exc):
    logger.error("Unhandled exception", exc_info=exc)
    return JSONResponse(status_code=500, content={"detail": "Internal server error"})


# Health check
@app.get("/health", tags=["health"])
async def health():
    return {"status": "ok"}
```

- [ ] **Step 4: Run tests — verify PASS**

```bash
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest tests/test_main.py -v
```

Expected: `3 passed`

- [ ] **Step 5: Commit**

```bash
git add backend/app/main.py backend/tests/test_main.py
git commit -m "feat: add FastAPI app factory with all routers and health endpoint"
```

---

## Task 10: Alembic Setup + Initial Migration

**Files:**
- Create: `backend/alembic.ini`
- Create: `backend/migrations/env.py`
- Create: `backend/migrations/script.py.mako`

- [ ] **Step 1: Initialise Alembic**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
uv run alembic init migrations
```

This generates `alembic.ini` and the `migrations/` directory.

- [ ] **Step 2: Update `alembic.ini` to use env var for DB URL**

Open `alembic.ini` and change:

```ini
sqlalchemy.url = driver://user:pass@localhost/dbname
```

to:

```ini
sqlalchemy.url =
```

(Leave it blank — we override it in `env.py` using `settings.database_url`.)

- [ ] **Step 3: Replace `migrations/env.py` with async-aware version**

```python
# backend/migrations/env.py
import asyncio
from logging.config import fileConfig

from alembic import context
from sqlalchemy.ext.asyncio import create_async_engine
from sqlmodel import SQLModel

# Import ALL models so Alembic can detect their tables
from app.features.users.models import User  # noqa: F401
from app.features.workspace.models import Workspace, Member, Invitation  # noqa: F401
from app.features.projects.models import Project  # noqa: F401
from app.features.tasks.models import Task  # noqa: F401
from app.features.comments.models import Comment  # noqa: F401

from app.core.config import settings

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = SQLModel.metadata


def run_migrations_offline() -> None:
    url = settings.database_url
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection):
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    engine = create_async_engine(settings.database_url)
    async with engine.connect() as connection:
        await connection.run_sync(do_run_migrations)
    await engine.dispose()


def run_migrations_online() -> None:
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
```

- [ ] **Step 4: Verify Alembic can see all models (dry run)**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="postgresql+asyncpg://postgres:postgres@localhost:5432/tinypm" \
JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run alembic check
```

Expected: `No new upgrade operations detected.` (or an error about no migration existing — both are fine at this stage). If you see `ImportError` that means a model isn't imported in `env.py`.

- [ ] **Step 5: Generate the initial migration (requires local PostgreSQL running)**

```bash
DATABASE_URL="postgresql+asyncpg://postgres:postgres@localhost:5432/tinypm" \
JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run alembic revision --autogenerate -m "initial schema"
```

Expected: A new file appears in `migrations/versions/` like `xxxx_initial_schema.py`.

- [ ] **Step 6: Apply the migration**

```bash
DATABASE_URL="postgresql+asyncpg://postgres:postgres@localhost:5432/tinypm" \
JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run alembic upgrade head
```

Expected: `Running upgrade -> xxxx, initial schema`

- [ ] **Step 7: Commit**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM
git add backend/alembic.ini backend/migrations/
git commit -m "feat: configure Alembic with async engine and generate initial schema migration"
```

---

## Task 11: Test Infrastructure — `conftest.py` + Factories

**Files:**
- Create: `backend/tests/conftest.py`
- Create: `backend/tests/factories.py`

- [ ] **Step 1: Write `tests/conftest.py`**

```python
# backend/tests/conftest.py
import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from sqlmodel import SQLModel

# Import all models so metadata is populated
from app.features.users.models import User  # noqa: F401
from app.features.workspace.models import Workspace, Member, Invitation  # noqa: F401
from app.features.projects.models import Project  # noqa: F401
from app.features.tasks.models import Task  # noqa: F401
from app.features.comments.models import Comment  # noqa: F401

from app.main import app
from app.core.database import get_db
from app.core.security import create_access_token

TEST_DATABASE_URL = "sqlite+aiosqlite:///:memory:"


@pytest_asyncio.fixture(scope="session")
async def db_engine():
    engine = create_async_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
    yield engine
    await engine.dispose()


@pytest_asyncio.fixture
async def db_session(db_engine):
    session_factory = async_sessionmaker(db_engine, class_=AsyncSession, expire_on_commit=False)
    async with session_factory() as session:
        yield session
        await session.rollback()


@pytest_asyncio.fixture
async def client(db_session):
    async def override_get_db():
        yield db_session

    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()


def auth_headers(user: User) -> dict:
    """Return Authorization header dict for a given user."""
    token = create_access_token(subject=str(user.id))
    return {"Authorization": f"Bearer {token}"}
```

- [ ] **Step 2: Write `tests/factories.py`**

```python
# backend/tests/factories.py
import factory
from uuid import uuid4
from app.core.security import hash_password
from app.features.users.models import User
from app.features.workspace.models import Workspace, Member, Role, Plan


class UserFactory(factory.Factory):
    class Meta:
        model = User

    id = factory.LazyFunction(uuid4)
    email = factory.Sequence(lambda n: f"user{n}@example.com")
    name = factory.Faker("name")
    hashed_password = factory.LazyFunction(lambda: hash_password("test-password"))
    email_verified = False
    notifications_enabled = True


class WorkspaceFactory(factory.Factory):
    class Meta:
        model = Workspace

    id = factory.LazyFunction(uuid4)
    name = factory.Sequence(lambda n: f"Workspace {n}")
    slug = factory.Sequence(lambda n: f"workspace-{n}")
    plan = Plan.free
    owner_id = factory.LazyFunction(uuid4)


class MemberFactory(factory.Factory):
    class Meta:
        model = Member

    workspace_id = factory.LazyFunction(uuid4)
    user_id = factory.LazyFunction(uuid4)
    role = Role.member
```

- [ ] **Step 3: Write a test that exercises the conftest fixtures**

```python
# backend/tests/test_conftest.py
import pytest
from tests.factories import UserFactory, WorkspaceFactory, MemberFactory
from app.features.users.models import User
from sqlmodel import select


async def test_db_session_can_insert_and_query(db_session):
    user = UserFactory.build()
    db_session.add(user)
    await db_session.commit()
    result = await db_session.execute(select(User).where(User.id == user.id))
    fetched = result.scalar_one_or_none()
    assert fetched is not None
    assert fetched.email == user.email


async def test_client_health_endpoint(client):
    response = await client.get("/health")
    assert response.status_code == 200


def test_user_factory_builds_unique_emails():
    u1 = UserFactory.build()
    u2 = UserFactory.build()
    assert u1.email != u2.email


def test_member_factory_defaults_to_member_role():
    from app.features.workspace.models import Role
    m = MemberFactory.build()
    assert m.role == Role.member
```

- [ ] **Step 4: Run — verify all PASS**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest tests/test_conftest.py -v
```

Expected: `4 passed`

- [ ] **Step 5: Run full test suite — verify everything still passes**

```bash
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest -v
```

Expected: All tests pass (test_security + test_models + test_main + test_conftest).

- [ ] **Step 6: Commit**

```bash
git add backend/tests/conftest.py backend/tests/factories.py backend/tests/test_conftest.py
git commit -m "feat: add test infrastructure — conftest fixtures and factory-boy factories"
```

---

## Task 12: Dockerfile + `backend/README.md`

**Files:**
- Create: `backend/Dockerfile`
- Create: `backend/README.md`

- [ ] **Step 1: Write `backend/Dockerfile`**

```dockerfile
# backend/Dockerfile
FROM python:3.13-slim

WORKDIR /app

RUN pip install uv

COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

COPY app/ app/
COPY migrations/ migrations/
COPY alembic.ini .

EXPOSE 8000
CMD ["uv", "run", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "2"]
```

- [ ] **Step 2: Write `backend/README.md`**

```markdown
# TinyPM Backend

FastAPI · Python 3.13 · SQLModel · PostgreSQL · Railway

## Local Setup

```bash
# 1. Install uv (if not present)
curl -Ls https://astral.sh/uv/install.sh | sh

# 2. Install dependencies
uv sync

# 3. Copy environment config
cp .env.example .env   # then edit .env with your values

# 4. Start PostgreSQL (Docker)
docker run -d --name tinypm-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=tinypm -p 5432:5432 postgres:16

# 5. Run database migrations
uv run alembic upgrade head

# 6. Start the dev server
uv run uvicorn app.main:app --reload --port 8000
```

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- Health: http://localhost:8000/health

## Running Tests

```bash
uv run pytest                          # all tests
uv run pytest tests/features/         # feature tests only
uv run pytest --cov=app               # with coverage
```

## Docker

```bash
docker build -t tinypm-backend .
docker run -p 8000:8000 --env-file .env tinypm-backend
```
```

- [ ] **Step 3: Verify Docker image builds**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
docker build -t tinypm-backend .
```

Expected: `Successfully built ...` with no errors.

- [ ] **Step 4: Commit**

```bash
git add backend/Dockerfile backend/README.md
git commit -m "feat: add Dockerfile and backend README"
```

---

## Task 13: Final Verification

- [ ] **Step 1: Run the complete test suite from scratch**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM/backend
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
  uv run pytest -v --tb=short
```

Expected: All tests pass, zero failures.

- [ ] **Step 2: Verify the dev server starts**

```bash
DATABASE_URL="sqlite+aiosqlite:///:memory:" JWT_SECRET="dev-secret-minimum-32-characters" \
FRONTEND_URL="http://localhost:3000" \
  uv run uvicorn app.main:app --reload --port 8000 &
sleep 3
curl -s http://localhost:8000/health
kill %1
```

Expected: `{"status":"ok"}`

- [ ] **Step 3: Final commit and tag**

```bash
cd /Users/fiqriismail/Playground/Trainings/TinyPM
git add -A
git commit -m "feat: complete BE-US-000 backend project setup"
```

---

## Self-Review Against BE-US-000 Acceptance Criteria

| Criterion | Task |
|-----------|------|
| Monorepo root with `backend/` and `frontend/` dirs | Task 1 |
| `.gitignore` covers Python, `.env`, IDE files | Task 1 |
| `README.md` at root links to both layers | Task 1 |
| Python 3.13 in `pyproject.toml` | Task 1 |
| `uv` as package manager, `uv.lock` committed | Task 1 |
| All production deps in `pyproject.toml` | Task 1 |
| Dev deps declared separately | Task 1 |
| `uv sync` installs cleanly | Task 1 |
| `backend/app/main.py` with CORS + all routers | Task 9 |
| `core/config.py` pydantic-settings Settings | Task 3 |
| `core/database.py` async engine + `get_db()` | Task 6 |
| `core/security.py` JWT + password utils | Task 4 |
| `core/dependencies.py` auth/workspace deps | Task 7 |
| `features/` directory with all 8 domain slices | Tasks 2 + 8 |
| Stub files per slice | Task 8 |
| All SQLModel models with correct fields | Task 5 |
| `alembic.ini` + `migrations/env.py` | Task 10 |
| All models imported in `env.py` | Task 10 |
| Initial migration generated | Task 10 |
| `alembic upgrade head` runs cleanly | Task 10 |
| `.env.example` with all required vars | Task 1 |
| Config fails fast on missing vars | Task 3 |
| CORS from `FRONTEND_URL` | Task 9 |
| All routers at `/api/v1/` prefixes | Task 9 |
| Global exception handlers | Task 9 |
| `GET /health` returns `{"status":"ok"}` | Task 9 |
| `tests/conftest.py` with all fixtures | Task 11 |
| factory-boy factories for User/Workspace/Member | Task 11 |
| `uv run pytest` passes zero failures | Tasks 4,5,9,11,13 |
| `backend/Dockerfile` builds cleanly | Task 12 |
| `README.md` inside `backend/` | Task 12 |
| `GET /docs` and `GET /redoc` accessible | Task 9 |
