# TinyPM — Backend Architecture

*FastAPI · Python 3.13 · SQLModel · PostgreSQL · Railway*

| | |
|---|---|
| **Version** | 1.0 |
| **Status** | Approved |
| **Date** | May 2026 |
| **Stack** | FastAPI, Python 3.13, SQLModel, PostgreSQL, Alembic |
| **Deployment** | Railway (API + DB) or Render |
| **PRD Reference** | `docs/PRD_Project_Management_Tool.md` |

---

## Table of Contents

1. [Overview](#1-overview)
2. [Tech Stack](#2-tech-stack)
3. [Repository Layout](#3-repository-layout)
4. [Vertical Slice Architecture](#4-vertical-slice-architecture)
5. [REST API Design](#5-rest-api-design)
6. [Authentication & Security](#6-authentication--security)
7. [Data Models](#7-data-models)
8. [Database & Migrations](#8-database--migrations)
9. [Feature Slice Reference](#9-feature-slice-reference)
10. [Email Notifications](#10-email-notifications)
11. [Billing & Tier Enforcement](#11-billing--tier-enforcement)
12. [Error Handling](#12-error-handling)
13. [Testing Strategy](#13-testing-strategy)
14. [Deployment & Environment](#14-deployment--environment)
15. [Development Setup](#15-development-setup)

---

## 1. Overview

The TinyPM backend is a **FastAPI** application running on **Python 3.13**, deployed on **Railway**. It is the single source of truth for all business logic and data. The Next.js frontend communicates with it exclusively over HTTPS — server-to-server for reads and via a Next.js proxy for browser-initiated mutations.

The backend follows **vertical slice architecture**: code is organised by product feature domain. Each slice (`auth`, `workspace`, `users`, `projects`, `tasks`, `comments`, `notifications`, `billing`) owns its own router, service, schemas, and SQLModel models. A thin `core/` layer provides shared infrastructure (database session, JWT, configuration, dependency injection) that is imported by slices but not the other way around.

### Key Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | FastAPI 0.115+ | Async-native, automatic OpenAPI docs, Pydantic v2 built-in |
| ORM / models | SQLModel | Unifies SQLAlchemy 2.0 + Pydantic v2 in one class — less boilerplate |
| DB driver | asyncpg | Fully async PostgreSQL driver; keeps event loop unblocked |
| Migrations | Alembic | Industry standard; works with SQLAlchemy metadata |
| Auth | JWT (HS256) access + refresh tokens | Stateless, no session store needed for v1.0 |
| Password hashing | bcrypt via passlib | Proven, slow-by-design hashing for security |
| Config | pydantic-settings | Typed env var loading with validation |
| Code organisation | Vertical slices | Domain isolation; each feature independently testable |

---

## 2. Tech Stack

| Package | Version | Purpose |
|---|---|---|
| `python` | 3.13 | Runtime |
| `fastapi` | 0.115+ | Web framework |
| `uvicorn[standard]` | latest | ASGI server (with `uvloop` + `httptools`) |
| `sqlmodel` | latest | ORM + schema (SQLAlchemy 2.0 + Pydantic v2) |
| `asyncpg` | latest | Async PostgreSQL driver |
| `alembic` | latest | Database schema migrations |
| `pydantic-settings` | v2 | Typed configuration from environment variables |
| `python-jose[cryptography]` | latest | JWT sign and verify |
| `passlib[bcrypt]` | latest | Password hashing |
| `httpx` | latest | Async HTTP client (email + payment provider calls) |
| `python-multipart` | latest | Form data parsing (file uploads if needed) |
| `pytest` | latest | Test framework |
| `pytest-asyncio` | latest | Async test support |
| `httpx` | latest | Test client (`AsyncClient`) |
| `factory-boy` | latest | Test fixture factories |

**Python version requirement:** `>=3.13`

**Dependency management:** `uv` (recommended) or `pip` with `pyproject.toml`

---

## 3. Repository Layout

The backend lives in `/backend` within the monorepo root.

```
backend/
├── app/
│   ├── main.py                     # FastAPI app factory, router registration, lifespan
│   ├── core/
│   │   ├── config.py               # Settings (pydantic-settings BaseSettings)
│   │   ├── database.py             # Async engine, session factory, get_db dependency
│   │   ├── security.py             # JWT issue/verify, password hash/verify
│   │   └── dependencies.py         # get_current_user, require_admin, get_workspace
│   │
│   └── features/                   # Vertical slices — one folder per domain
│       ├── auth/
│       │   ├── router.py
│       │   ├── service.py
│       │   └── schemas.py
│       ├── users/
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py           # User SQLModel
│       ├── workspace/
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py           # Workspace, Member, Invitation SQLModels
│       ├── projects/
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py           # Project SQLModel
│       ├── tasks/
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py           # Task, TaskStatus SQLModels
│       ├── comments/
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── schemas.py
│       │   └── models.py           # Comment SQLModel
│       ├── notifications/
│       │   ├── service.py          # Email dispatch (async background tasks)
│       │   └── templates/          # Jinja2 HTML email templates
│       │       ├── task_assigned.html
│       │       ├── comment_added.html
│       │       └── workspace_invite.html
│       └── billing/
│           ├── router.py
│           ├── service.py          # Tier enforcement, plan checks
│           └── schemas.py
│
├── migrations/                     # Alembic
│   ├── env.py
│   ├── script.py.mako
│   └── versions/
│
├── tests/
│   ├── conftest.py                 # Test DB, app fixture, auth helpers
│   └── features/                  # Mirrors features/ structure
│       ├── test_auth.py
│       ├── test_projects.py
│       ├── test_tasks.py
│       └── ...
│
├── pyproject.toml                  # Dependencies + tool config
├── alembic.ini
└── Dockerfile
```

---

## 4. Vertical Slice Architecture

Each **feature slice** under `features/` is a self-contained vertical cut through the stack:

```
features/<domain>/
├── router.py      # FastAPI APIRouter — HTTP endpoints only, no logic
├── service.py     # Business logic — calls DB session, other services
├── schemas.py     # Pydantic (SQLModel) request/response schemas
└── models.py      # SQLModel table definitions (DB tables)
```

### Rules

- **Routers** contain no logic — they validate input, call the service, return the response.
- **Services** contain all logic — no direct HTTP knowledge (`Request`, `Response`).
- **A slice imports `core/`** for infrastructure (`get_db`, `get_current_user`, `settings`).
- **A slice may call another slice's service** (e.g., `notifications.service` called from `tasks.service`), but never another slice's router.
- **Models** are only imported by the owning slice's service. Cross-slice reads use the service interface, not direct ORM queries.

### App Assembly (`main.py`)

```python
from fastapi import FastAPI
from app.features.auth.router import router as auth_router
from app.features.users.router import router as users_router
from app.features.workspace.router import router as workspace_router
from app.features.projects.router import router as projects_router
from app.features.tasks.router import router as tasks_router
from app.features.comments.router import router as comments_router
from app.features.billing.router import router as billing_router

app = FastAPI(title="TinyPM API", version="1.0.0")

app.include_router(auth_router,      prefix="/api/v1/auth",       tags=["auth"])
app.include_router(users_router,     prefix="/api/v1/users",      tags=["users"])
app.include_router(workspace_router, prefix="/api/v1/workspaces", tags=["workspace"])
app.include_router(projects_router,  prefix="/api/v1",            tags=["projects"])
app.include_router(tasks_router,     prefix="/api/v1",            tags=["tasks"])
app.include_router(comments_router,  prefix="/api/v1",            tags=["comments"])
app.include_router(billing_router,   prefix="/api/v1/billing",    tags=["billing"])
```

---

## 5. REST API Design

### Conventions

- **Versioning:** All routes prefixed `/api/v1/`
- **JSON only:** `Content-Type: application/json`
- **Authentication:** `Authorization: Bearer <access_token>` on all protected routes
- **Pagination:** Cursor-based for task lists (`?cursor=<id>&limit=50`)
- **Errors:** RFC 7807 problem detail format (`{ "detail": "..." }`)
- **Status codes:** 200 (ok), 201 (created), 204 (deleted), 400 (bad request), 401 (unauthenticated), 403 (forbidden), 404 (not found), 409 (conflict), 422 (validation error), 429 (rate limited)

### Full Endpoint Map

#### Auth

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Register new user + create workspace | No |
| POST | `/api/v1/auth/login` | Email + password login, returns tokens | No |
| POST | `/api/v1/auth/refresh` | Exchange refresh token for new access token | Refresh token |
| POST | `/api/v1/auth/logout` | Revoke refresh token | Yes |
| POST | `/api/v1/auth/verify-email` | Confirm email verification token | No |
| POST | `/api/v1/auth/password-reset/request` | Send password reset email | No |
| POST | `/api/v1/auth/password-reset/confirm` | Set new password using reset token | No |

#### Users

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/users/me` | Get current user profile | Yes |
| PATCH | `/api/v1/users/me` | Update name or password | Yes |
| DELETE | `/api/v1/users/me` | Delete account | Yes |
| GET | `/api/v1/users/me/tasks` | All tasks assigned to current user (My Tasks) | Yes |

#### Workspace

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/workspaces/me` | Get the current user's workspace | Yes |
| PATCH | `/api/v1/workspaces/{workspace_id}` | Update workspace name | Admin |
| GET | `/api/v1/workspaces/{workspace_id}/members` | List workspace members | Yes |
| POST | `/api/v1/workspaces/{workspace_id}/invitations` | Invite member by email | Admin |
| GET | `/api/v1/invitations/{token}/accept` | Accept workspace invitation | No |
| DELETE | `/api/v1/workspaces/{workspace_id}/members/{user_id}` | Remove member | Admin |

#### Projects

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/workspaces/{workspace_id}/projects` | List all projects in workspace | Yes |
| POST | `/api/v1/workspaces/{workspace_id}/projects` | Create project | Yes |
| GET | `/api/v1/projects/{project_id}` | Get project detail | Yes |
| PATCH | `/api/v1/projects/{project_id}` | Update project (name, colour, icon) | Yes |
| DELETE | `/api/v1/projects/{project_id}` | Archive project (soft delete) | Yes |

#### Tasks

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/projects/{project_id}/tasks` | List tasks in project (filterable) | Yes |
| POST | `/api/v1/projects/{project_id}/tasks` | Create task | Yes |
| GET | `/api/v1/tasks/{task_id}` | Get task detail | Yes |
| PATCH | `/api/v1/tasks/{task_id}` | Update task (title, status, assignee, due date) | Yes |
| DELETE | `/api/v1/tasks/{task_id}` | Delete task | Yes |

Query parameters for task list: `?assignee_id=`, `?status=`, `?due_before=`, `?sort_by=due_date|created_at`, `?cursor=`, `?limit=`

#### Comments

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/tasks/{task_id}/comments` | List comments on task | Yes |
| POST | `/api/v1/tasks/{task_id}/comments` | Add comment | Yes |
| PATCH | `/api/v1/comments/{comment_id}` | Edit own comment | Yes |
| DELETE | `/api/v1/comments/{comment_id}` | Delete own comment | Yes |

#### Billing

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/billing/plan` | Get current workspace plan + limits | Yes |
| POST | `/api/v1/billing/upgrade` | Initiate upgrade (returns checkout URL) | Admin |
| POST | `/api/v1/billing/webhook` | Payment provider webhook (unsigned route, verified by signature) | No |
| GET | `/api/v1/billing/invoices` | List billing invoices | Admin |

---

## 6. Authentication & Security

### JWT Token Design

| Token | Algorithm | Lifetime | Payload |
|---|---|---|---|
| Access token | HS256 | 15 minutes | `sub` (user_id), `workspace_id`, `role`, `exp` |
| Refresh token | HS256 | 7 days | `sub` (user_id), `jti` (unique id), `exp` |

The `jti` claim on refresh tokens enables single-use rotation: each refresh issues a new refresh token and the old `jti` is stored as revoked in a `revoked_tokens` DB table (or Redis in a future release). For v1.0, revocation uses the PostgreSQL table.

### Password Security

- Passwords are hashed with **bcrypt** (cost factor 12) via `passlib`.
- Plain-text passwords never leave the service boundary.
- Password reset uses a short-lived signed token (HMAC-SHA256, 1 hour TTL) stored in DB.

### Workspace Isolation

Every protected endpoint asserts workspace membership before operating on data:

```python
# core/dependencies.py
async def get_workspace_member(
    workspace_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> Member:
    member = await workspace_service.get_member(db, workspace_id, current_user.id)
    if not member:
        raise HTTPException(403, "Not a member of this workspace")
    return member
```

All project, task, and comment routers depend on `get_workspace_member` — a user from a different workspace cannot access data even with a valid token.

### HTTPS

All traffic is HTTPS-only. Railway terminates TLS. The FastAPI app runs plain HTTP internally on the Railway private network.

---

## 7. Data Models

All models use **SQLModel** — a single class defines both the PostgreSQL table (`table=True`) and the Pydantic schema used for validation.

### User

```python
class User(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    email: str = Field(unique=True, index=True, max_length=255)
    hashed_password: str
    name: str = Field(max_length=100)
    email_verified: bool = False
    notifications_enabled: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

### Workspace

```python
class Plan(str, Enum):
    free = "free"
    starter = "starter"
    pro = "pro"

class Workspace(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    name: str = Field(max_length=100)
    slug: str = Field(unique=True, index=True, max_length=50)
    plan: Plan = Plan.free
    owner_id: UUID = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

### Member

```python
class Role(str, Enum):
    admin = "admin"
    member = "member"

class Member(SQLModel, table=True):
    workspace_id: UUID = Field(foreign_key="workspace.id", primary_key=True)
    user_id: UUID = Field(foreign_key="user.id", primary_key=True)
    role: Role = Role.member
    joined_at: datetime = Field(default_factory=datetime.utcnow)
```

### Invitation

```python
class Invitation(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    workspace_id: UUID = Field(foreign_key="workspace.id")
    email: str = Field(index=True)
    token: str = Field(unique=True, index=True)
    expires_at: datetime
    accepted_at: datetime | None = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

### Project

```python
class Project(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    workspace_id: UUID = Field(foreign_key="workspace.id", index=True)
    name: str = Field(max_length=100)
    description: str | None = Field(default=None, max_length=500)
    colour: str = Field(default="#6366f1", max_length=7)   # hex colour
    icon: str | None = Field(default=None, max_length=10)  # emoji or icon key
    is_archived: bool = False
    created_by: UUID = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

### Task

```python
class TaskStatus(str, Enum):
    todo = "todo"
    in_progress = "in_progress"
    done = "done"

class Task(SQLModel, table=True):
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

### Comment

```python
class Comment(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    task_id: UUID = Field(foreign_key="task.id", index=True)
    author_id: UUID = Field(foreign_key="user.id")
    body: str = Field(max_length=5000)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    edited_at: datetime | None = None
```

### Entity Relationship Summary

```
User ──< Member >── Workspace
                       │
                    Project
                       │
                     Task ──< Comment
                    (assignee → User)
                    (author → User)
```

---

## 8. Database & Migrations

### Connection

Async PostgreSQL via **asyncpg** with SQLAlchemy 2.0 async engine:

```python
# core/database.py
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

engine = create_async_engine(
    settings.database_url,          # postgresql+asyncpg://...
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True,
)

AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session
```

### Migrations (Alembic)

All schema changes go through Alembic. No auto-migration in production — migrations are committed to the repo and run explicitly on deploy.

```bash
# Generate a new migration
alembic revision --autogenerate -m "add task due_date index"

# Apply all pending migrations
alembic upgrade head

# Roll back one step
alembic downgrade -1
```

The `migrations/env.py` imports all SQLModel models so Alembic can detect schema changes via metadata diffing.

### Indexing Strategy

| Table | Indexed columns | Reason |
|---|---|---|
| `user` | `email` | Login lookup |
| `task` | `project_id`, `assignee_id` | List/filter by project; My Tasks view |
| `project` | `workspace_id` | Project list by workspace |
| `member` | `(workspace_id, user_id)` PK | Membership check |
| `comment` | `task_id` | Comment thread load |
| `invitation` | `token`, `email` | Accept by token; check existing invite |

---

## 9. Feature Slice Reference

### `features/auth`

**Responsibilities:** Token issuance, token refresh, logout.

- `POST /auth/login` → verify email + password, issue access + refresh tokens
- `POST /auth/refresh` → verify refresh token `jti`, issue new token pair (rotation)
- `POST /auth/logout` → revoke refresh token `jti`

Password reset and email verification live in `features/users` as they operate on the User model.

### `features/users`

**Responsibilities:** User CRUD, email verification, password reset.

- Signup: creates `User` + `Workspace` + first `Member` (admin role) in a single transaction
- Email verification: generates a signed token, dispatches via `notifications.service`
- Password reset: issues a short-lived token, validates on confirm, updates `hashed_password`

### `features/workspace`

**Responsibilities:** Workspace settings, member management, invitations.

- Invitation flow: generates a UUID token, stores in `Invitation`, dispatches invite email
- Member removal: soft-enforced — deletes `Member` row; user's tasks are retained and unassigned
- Admin-only operations enforced via `require_admin` dependency

### `features/projects`

**Responsibilities:** Project CRUD within a workspace.

- Archive: sets `is_archived = True`; archived projects excluded from default list query
- Tier enforcement: on create, checks `billing.service.check_project_limit(workspace_id)` before insert

### `features/tasks`

**Responsibilities:** Task CRUD within a project; My Tasks cross-project view.

- Quick-add: title-only POST, defaults `status=todo`
- Tier enforcement: on create, checks `billing.service.check_task_limit(project_id)`
- Assignment change: triggers `notifications.service.notify_task_assigned` when `assignee_id` is set or changed (PRD NOTI-1)

### `features/comments`

**Responsibilities:** Comment CRUD on tasks.

- On create: triggers `notifications.service.notify_comment_added` if task has an assignee (PRD NOTI-2)
- Edit/delete: only the `author_id` matching `current_user.id` is permitted

### `features/notifications`

**Responsibilities:** Async email dispatch only (no in-app notifications in v1.0).

- Called as a **FastAPI `BackgroundTask`** — fire-and-forget so the HTTP response is not blocked
- Uses `httpx.AsyncClient` to call the email provider REST API
- Templates: Jinja2 HTML templates in `notifications/templates/`

```python
# Example: called from tasks/service.py
from fastapi import BackgroundTasks
from app.features.notifications import service as notify

async def create_task(db, task_in, background_tasks: BackgroundTasks):
    task = await _insert_task(db, task_in)
    if task.assignee_id:
        background_tasks.add_task(notify.send_task_assigned, task)
    return task
```

### `features/billing`

**Responsibilities:** Plan storage, tier limit enforcement, payment provider integration.

- `billing.service.check_project_limit(workspace_id)` — raises `HTTP 402` with upgrade prompt if Free tier project cap reached
- `billing.service.check_task_limit(project_id)` — same pattern for task cap
- Payment provider integration is **abstracted behind a `PaymentProvider` protocol** — the concrete implementation (Stripe, Lemon Squeezy, etc.) is injected via `settings.payment_provider`; the interface is defined but the concrete class is a placeholder for v1.0

---

## 10. Email Notifications

### Events (PRD NOTI-1, NOTI-2)

| Event | Recipient | Trigger |
|---|---|---|
| Task assigned | Assignee | `tasks.service.create_task` or `tasks.service.update_task` when `assignee_id` changes |
| Comment added | Task assignee | `comments.service.create_comment` |
| Workspace invitation | Invitee email | `workspace.service.create_invitation` |
| Password reset | User | `users.service.request_password_reset` |
| Email verification | User | `users.service.create_user` |

### Email Provider Abstraction

The `notifications.service` calls an email provider via a thin `EmailClient` protocol. For v1.0 the concrete implementation is configurable via `settings.email_provider` (`resend` or `sendgrid`). Switching providers requires only changing the concrete client class.

### Opt-out (PRD NOTI-3)

Before dispatching, `notifications.service` checks `user.notifications_enabled`. If `False`, the email is skipped silently. Users toggle this in Settings via `PATCH /api/v1/users/me`.

---

## 11. Billing & Tier Enforcement

### Tier Limits (v1.0 defaults — adjust before launch)

| | Free | Starter | Pro |
|---|---|---|---|
| Active projects | 2 | 15 | Unlimited |
| Tasks per project | 50 | 500 | Unlimited |
| Members | 10 | 10 | 10 |

### Enforcement Points

Limits are enforced **server-side** at the service layer, not the API layer. Before any `create_project` or `create_task` call completes, the billing service is consulted:

```python
# features/billing/service.py
async def check_project_limit(db: AsyncSession, workspace_id: UUID) -> None:
    workspace = await get_workspace(db, workspace_id)
    limits = TIER_LIMITS[workspace.plan]
    if limits.projects is not None:
        count = await count_active_projects(db, workspace_id)
        if count >= limits.projects:
            raise HTTPException(
                status_code=402,
                detail={
                    "code": "project_limit_reached",
                    "current_plan": workspace.plan,
                    "limit": limits.projects,
                    "upgrade_url": "/billing",
                }
            )
```

The `402 Payment Required` response includes the current plan and upgrade URL, allowing the frontend to render a contextual upgrade prompt (PRD BILL-3).

### Payment Provider Integration

The payment provider is **a placeholder for v1.0**. The integration surface is:

1. `POST /api/v1/billing/upgrade` — returns a checkout session URL (provider-generated). Frontend redirects user to this URL.
2. `POST /api/v1/billing/webhook` — receives subscription events from the payment provider. On `subscription.activated` or `subscription.updated`, updates `workspace.plan` in DB. Webhook signature is verified before processing.

---

## 12. Error Handling

### Global Exception Handler

Registered on the FastAPI app in `main.py`:

```python
@app.exception_handler(RequestValidationError)
async def validation_handler(request, exc):
    return JSONResponse(status_code=422, content={"detail": exc.errors()})

@app.exception_handler(Exception)
async def unhandled_handler(request, exc):
    logger.error("Unhandled exception", exc_info=exc)
    return JSONResponse(status_code=500, content={"detail": "Internal server error"})
```

### HTTP Error Conventions

| Code | When |
|---|---|
| 400 | Bad request (business rule violation, e.g. inviting existing member) |
| 401 | Missing or invalid access token |
| 403 | Valid token but insufficient permission (wrong workspace, not admin) |
| 404 | Resource not found |
| 409 | Conflict (e.g. duplicate email on signup) |
| 402 | Tier limit reached — includes upgrade info in body |
| 422 | Pydantic validation failure (FastAPI default) |

---

## 13. Testing Strategy

### Test Layout

Tests mirror the `features/` structure under `tests/features/`. Each slice has its own test file.

### Test Database

`conftest.py` creates a disposable SQLite (or test PostgreSQL) database per test session, applies all Alembic migrations, and provides a `TestClient` backed by an `AsyncClient`.

```python
# tests/conftest.py
@pytest.fixture(scope="session")
async def db_engine():
    engine = create_async_engine("sqlite+aiosqlite:///:memory:")
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
    yield engine
    await engine.dispose()
```

### Coverage Targets

| Layer | Approach | Target |
|---|---|---|
| Service functions | Unit tests with DB fixture | 80%+ |
| Routers | Integration tests via `AsyncClient` | All P0 endpoints |
| Auth flows | End-to-end (signup → login → protected call) | 100% of auth paths |
| Billing enforcement | Unit tests for limit check logic | 100% |

### Factory Boy

Test fixtures are defined as `factory_boy` factories to eliminate repetitive setup:

```python
class UserFactory(AsyncSQLModelFactory):
    class Meta:
        model = User
    email = factory.Sequence(lambda n: f"user{n}@example.com")
    name = factory.Faker("name")
    hashed_password = hash_password("test-password")
```

---

## 14. Deployment & Environment

### Railway Configuration

**Services:**
- `tinypm-api` — FastAPI app, Dockerfile build, port 8000
- `tinypm-db` — Railway managed PostgreSQL 16

**Deploy steps on new release:**
1. Railway builds Docker image from `backend/Dockerfile`
2. Runs `alembic upgrade head` as a pre-deploy command
3. Starts `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 2`

### Dockerfile

```dockerfile
FROM python:3.13-slim

WORKDIR /app

RUN pip install uv
COPY pyproject.toml .
RUN uv sync --frozen --no-dev

COPY app/ app/
COPY migrations/ migrations/
COPY alembic.ini .

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "2"]
```

### Environment Variables

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string (asyncpg) | `postgresql+asyncpg://user:pass@host/db` |
| `JWT_SECRET` | HMAC secret for signing JWTs (min 32 chars) | — |
| `JWT_ALGORITHM` | JWT algorithm | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Access token lifetime | `15` |
| `REFRESH_TOKEN_EXPIRE_DAYS` | Refresh token lifetime | `7` |
| `EMAIL_PROVIDER` | Email provider name | `resend` |
| `EMAIL_API_KEY` | Email provider API key | — |
| `EMAIL_FROM` | Sender address | `hello@tinypm.io` |
| `PAYMENT_PROVIDER` | Payment provider name | `stripe` (placeholder) |
| `PAYMENT_WEBHOOK_SECRET` | Webhook signature secret | — |
| `FRONTEND_URL` | Next.js public URL (for email links) | `https://app.tinypm.io` |
| `ENVIRONMENT` | Runtime environment | `production` |

---

## 15. Development Setup

```bash
# From monorepo root
cd backend

# Install uv (if not present)
curl -Ls https://astral.sh/uv/install.sh | sh

# Create virtual environment + install dependencies
uv sync

# Copy environment template
cp .env.example .env

# Start PostgreSQL locally (Docker)
docker run -d \
  --name tinypm-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=tinypm \
  -p 5432:5432 \
  postgres:16

# Run migrations
uv run alembic upgrade head

# Start dev server
uv run uvicorn app.main:app --reload --port 8000
# → http://localhost:8000
# → http://localhost:8000/docs  (Swagger UI)
# → http://localhost:8000/redoc (ReDoc)
```

### Running Tests

```bash
# All tests
uv run pytest

# Specific slice
uv run pytest tests/features/test_tasks.py

# With coverage
uv run pytest --cov=app --cov-report=term-missing
```

### Required `.env` keys for local development

```env
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/tinypm
JWT_SECRET=dev-secret-minimum-32-characters-long
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7
EMAIL_PROVIDER=console          # prints emails to stdout locally
FRONTEND_URL=http://localhost:3000
ENVIRONMENT=development
```

---

*— End of Backend Architecture Document —*
