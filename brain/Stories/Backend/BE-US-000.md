---
tags: [backend, setup]
id: BE-US-000
title: Backend Project Setup (Python / FastAPI)
status: Draft
priority: P0
prd_ref: SETUP-BE
epic: Foundation
story_points: TBD
sprint: 1
---

## User Story
As the **engineering team**, I want to **initialise the FastAPI backend project with all dependencies, folder structure, core infrastructure, and local tooling configured**,  
so that **every feature story can be built on a consistent, working foundation from day one**.

## Acceptance Criteria

### Repository & Monorepo
- [ ] Monorepo root contains `backend/` and `frontend/` directories
- [ ] `.gitignore` covers Python (`__pycache__`, `.venv`, `*.pyc`), `.env`, and IDE files
- [ ] `README.md` at root links to both `backend/` and `frontend/` setup guides

### Python Project
- [ ] Python `3.13` declared as the minimum runtime in `pyproject.toml`
- [ ] `uv` used as the package manager; `uv.lock` committed to the repo
- [ ] All production dependencies declared in `pyproject.toml`:
  - `fastapi>=0.115`, `uvicorn[standard]`, `sqlmodel`, `asyncpg`
  - `alembic`, `pydantic-settings`, `python-jose[cryptography]`, `passlib[bcrypt]`
  - `httpx`, `python-multipart`
- [ ] Dev dependencies declared separately: `pytest`, `pytest-asyncio`, `factory-boy`, `aiosqlite`
- [ ] `uv sync` installs everything cleanly in a fresh environment

### Directory Structure
- [ ] `backend/app/main.py` — FastAPI app factory with CORS middleware and all routers registered
- [ ] `backend/app/core/config.py` — `pydantic-settings` `Settings` class loading all required env vars
- [ ] `backend/app/core/database.py` — async engine, `AsyncSessionLocal`, and `get_db()` dependency
- [ ] `backend/app/core/security.py` — `create_access_token()`, `verify_token()`, `hash_password()`, `verify_password()`
- [ ] `backend/app/core/dependencies.py` — `get_current_user()`, `require_admin()`, `get_workspace_member()`
- [ ] `backend/app/features/` directory exists with one sub-folder per domain slice: `auth`, `users`, `workspace`, `projects`, `tasks`, `comments`, `notifications`, `billing`
- [ ] Each slice folder contains stub files: `router.py`, `service.py`, `schemas.py`, `models.py` (where applicable)

### Database & Migrations
- [ ] `alembic.ini` configured to point at `migrations/` directory
- [ ] `migrations/env.py` imports all SQLModel models so Alembic can detect schema changes
- [ ] Initial migration generated: creates all tables (`user`, `workspace`, `member`, `invitation`, `project`, `task`, `comment`)
- [ ] `alembic upgrade head` runs cleanly against a local PostgreSQL instance
- [ ] All SQLModel models defined with correct fields, types, indexes, and foreign keys as per ARCH_Backend §7

### Configuration & Environment
- [ ] `.env.example` documents all required environment variables with descriptions and example values:
  `DATABASE_URL`, `JWT_SECRET`, `JWT_ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`,
  `REFRESH_TOKEN_EXPIRE_DAYS`, `EMAIL_PROVIDER`, `EMAIL_API_KEY`, `EMAIL_FROM`,
  `PAYMENT_PROVIDER`, `PAYMENT_WEBHOOK_SECRET`, `FRONTEND_URL`, `ENVIRONMENT`
- [ ] `core/config.py` validates all required env vars on startup; app fails fast with a clear error if any are missing

### App Factory (`main.py`)
- [ ] FastAPI app created with `title="TinyPM API"` and `version="1.0.0"`
- [ ] CORS middleware configured to allow requests from `FRONTEND_URL`
- [ ] All feature routers registered with correct `/api/v1/` prefixes and tags
- [ ] Global exception handlers registered for `RequestValidationError` (422) and unhandled `Exception` (500)
- [ ] `GET /health` endpoint returns `{ "status": "ok" }` — used by Railway health checks

### Testing Infrastructure
- [ ] `tests/conftest.py` provides:
  - `db_engine` fixture — in-memory SQLite (aiosqlite) with all migrations applied
  - `db_session` fixture — per-test async session
  - `client` fixture — `httpx.AsyncClient` backed by the FastAPI test app
  - `auth_headers(user)` helper — returns `Authorization: Bearer ...` header for a given user
- [ ] `factory-boy` factories defined for `User`, `Workspace`, `Member` models
- [ ] `uv run pytest` passes with zero test failures on a clean checkout

### Dockerfile & Deployment
- [ ] `backend/Dockerfile` builds a minimal `python:3.13-slim` image using `uv`
- [ ] Docker image starts the server with `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 2`
- [ ] `EXPOSE 8000` declared
- [ ] Image builds cleanly with `docker build -t tinypm-backend .`

### Developer Experience
- [ ] `README.md` inside `backend/` documents the full local setup in ≤ 10 commands (see ARCH §15)
- [ ] `GET /docs` (Swagger UI) and `GET /redoc` (ReDoc) are accessible in development
- [ ] `--reload` flag works correctly with uvicorn in dev mode

## Technical Notes
- Architecture reference: [[ARCH_Backend]]
- Stack: FastAPI 0.115+, Python 3.13, SQLModel, asyncpg, Alembic, pydantic-settings, uv
- Deployment target: Railway (`tinypm-api` service + managed PostgreSQL 16)
- All feature stories (BE-US-001 → BE-US-031) depend on this setup being complete first
- Vertical slice structure must be in place before any feature slice is implemented

## Dependencies
- No story dependencies — this is the foundation all other BE stories build on
