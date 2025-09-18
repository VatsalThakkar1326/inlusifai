# Copilot Engineering Guidance

This document instructs GitHub Copilot (and human collaborators) how to work within this repository to take the Lovable.dev generated frontend and evolve it into a production-grade full‑stack platform.

---
## Golden Rules
1. Always assume Windows + PowerShell environment.
2. Always activate the Python virtual environment before running backend-related commands:  
   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```
3. Prefer explicit PowerShell commands (no bashisms like `export`, `source`, `&&`). Use `;` only when chaining is unavoidable.
4. Keep changes minimal, focused, and reversible. One concern per commit.
5. Use environment variables via PowerShell `$env:VAR = "value"` (temporary for session) or a `.env` file (never commit secrets).
6. Write/update docs & tests alongside feature code (no stale instructions).
7. Any generated code must be idempotent and respect existing style and architecture choices.

---
## Current State Summary
- Frontend: Vite + React + TypeScript + Tailwind + shadcn/ui, using placeholder/demo data (no live API calls yet).
- No backend implemented yet (only a `diagram_code` utility folder and DB schema draft in `database.md`).
- Planned Database: PostgreSQL (Supabase recommended) per `database.md`.
- State/Data Libraries in place: React Query (for future API integration), Zustand (local state), Zod (validation), React Hook Form (forms).

---
## Target Architecture (Incremental Roadmap)

### 1. Backend Stack Choice
Recommended: **FastAPI** (Python) + **PostgreSQL (Supabase)** + **SQLModel or SQLAlchemy** + **Alembic** for migrations.
Rationale: Async, great OpenAPI schema generation, easy React Query integration.

Alternative (if Node preferred): NestJS + Prisma + PostgreSQL. (Only switch if Python constraints arise.)

### 2. Service Layer Breakdown
| Layer | Responsibility | Tools |
|-------|----------------|-------|
| API Edge | HTTP/JSON, auth, pagination, versioning | FastAPI routers |
| Domain / Services | Business rules, orchestration | Plain Python modules |
| Data Access | ORM models, queries, migrations | SQLModel/SQLAlchemy + Alembic |
| Background Jobs (Phase 2) | Emails, async enrichments | Celery + Redis / or Supabase functions |
| File Storage | Documents, uploads | Supabase storage (or S3 compatible) |
| Auth | Supabase auth JWT verification | FastAPI dependency + RLS in DB |
| Observability | Logging + metrics | Structlog / Loguru + OpenTelemetry (later) |

### 3. Core API Domains (Phase 1)
Implement minimal CRUD + list endpoints for:
1. Profiles (read/update self)
2. Organizations & membership
3. Opportunities
4. Contacts + Activities (basic logging)
5. Auth session introspection (decode Supabase JWT)

### 4. Phase 2 Enhancements
- Documents (upload + metadata)
- Invite campaigns + invite links
- Notifications
- Analytics event ingestion endpoint

### 5. Phase 3
- Aggregated metrics endpoints
- Advanced search & filtering
- Background processing & webhooks

---
## Backend Folder Structure (to be created)
```
backend/
  app/
    core/            # settings, config, security
    db/              # models, session, migrations
    api/             # routers (versioned: v1)
      v1/
        endpoints/
    schemas/         # Pydantic models (request/response)
    services/        # domain services
    dependencies/    # shared FastAPI dependencies
    utils/
    main.py          # FastAPI app factory
  tests/
    api/
    services/
  alembic/           # migration env
```

---
## Environment & Tooling

### Virtual Environment
Backend Python deps live inside `.venv` (already present). Always activate first:
```powershell
.\.venv\Scripts\Activate.ps1
```
If recreating:
```powershell
python -m venv .venv; .\.venv\Scripts\Activate.ps1; python -m pip install --upgrade pip
```

### Installing Backend Dependencies (after we add `backend/requirements.txt`):
```powershell
pip install -r backend\requirements.txt
```

### Example Future `backend/requirements.txt` (baseline)
```
fastapi
uvicorn[standard]
sqlmodel
alembic
psycopg[binary]
python-dotenv
pydantic-settings
python-jose[cryptography]
passlib[bcrypt]
httpx
structlog
```
(Extend as features grow.)

---
## Configuration Strategy
1. Use Pydantic Settings class (reads `.env`).
2. Do NOT hardcode secrets—store in `.env` (never commit) or Supabase dashboard.
3. Provide sample file: `backend/.env.example` (non-sensitive defaults).
4. Support override hierarchy: `.env.local` > `.env` > environment.

---
## API Conventions
- Base path: `/api/v1`.
- JSON only; camelCase in frontend, snake_case in backend (map via transform utils if desired).
- Pagination: `?page=1&page_size=20`.
- Filtering: `?status=submitted&search=term`.
- Sorting: `?sort=-created_at` (leading `-` = DESC).
- Errors: consistent envelope:
```json
{ "error": { "code": "NOT_FOUND", "message": "Opportunity not found" } }
```

---
## Auth Flow (Supabase)
1. Frontend uses Supabase JS SDK for sign-in/up.
2. Access token (JWT) attached as `Authorization: Bearer <token>`.
3. Backend validates signature with Supabase JWKS (cache keys).
4. RLS policies in DB enforce row-level access; backend enforces coarse permissions.

If local dev without Supabase: provide a mock auth dependency that injects a test user.

---
## Database Alignment
Use `database.md` as the source of truth. For each table introduced:
1. Create SQLModel model (mirrors columns) or raw Alembic migration if using enums.
2. Add Alembic migration script with forward & downgrade operations.
3. Keep an Architecture Decision Record (ADR) when deviating.

Enum handling: create via Alembic `op.execute("CREATE TYPE ...")` before model table creation.

---
## Frontend Integration Plan
| Step | Action | Notes |
|------|--------|-------|
| 1 | Introduce an `apiClient` wrapper (fetch/httpx via fetch) | Centralize base URL, auth header | 
| 2 | Replace demo stores with React Query hooks | Keyed queries: `['opportunities', filters]` |
| 3 | Add optimistic updates for lightweight mutations | fallback to invalidate queries |
| 4 | Add error + loading skeleton states | Use shadcn components |
| 5 | Add `.env` variables for `VITE_API_URL` | Document in README |
| 6 | Feature flag incremental rollout | Use simple config store |

### Minimal React Query Hook Example (future)
```ts
export const useOpportunities = (filters) => {
  return useQuery({
    queryKey: ['opportunities', filters],
    queryFn: async () => {
      const params = new URLSearchParams(filters as any);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/opportunities?${params}` , {
        headers: { Authorization: `Bearer ${supabase.auth.getSession()?.access_token}` }
      });
      if (!res.ok) throw new Error('Failed to load opportunities');
      return res.json();
    }
  });
};
```

---
## Quality Gates
- Lint & typecheck must pass before commit (`npm run lint` and `tsc --noEmit` for frontend; `ruff`/`mypy` (if added) for backend).
- API endpoints must have at least one test (pytest) touching success + 1 error case.
- Migrations auto-generated should be reviewed manually.
- No direct DB access from React components—always via hooks/services.

---
## Logging & Observability (Later)
- Add structured logging early (JSON lines) for backend.
- Provide request ID middleware.
- Optionally integrate OpenTelemetry for tracing once traffic matters.

---
## Deployment Strategy (Preview)
Phase 1: Single VM / Render / Railway / Supabase hosted DB.
Phase 2: Containerize (Dockerfile + docker-compose for local dev: app + db + redis).
Phase 3: CI/CD (GitHub Actions): test, build, push image, run migrations, deploy.

---
## Copilot Usage Patterns
| Scenario | Prompt Template |
|----------|-----------------|
| Create new FastAPI router | "Add CRUD router for Opportunity with filtering and pagination (FastAPI + SQLModel)." |
| Write Alembic migration | "Generate Alembic migration for adding enum opportunity_status and opportunities table." |
| Add React Query hook | "Convert this local Zustand opportunity store into a React Query hook hitting /api/v1/opportunities." |
| Replace mock data | "Refactor component to fetch paginated opportunities from useOpportunities hook; include loading + error states." |

When Copilot output seems too generic: constrain with explicit file paths, accepted types, and naming conventions.

---
## Step-by-Step Initial Implementation Sequence
1. Scaffold backend folder + config + requirements.
2. Add FastAPI app factory + health endpoint `/api/health`.
3. Configure DB session + first migration (enums + `profiles`, `organizations`).
4. Implement auth dependency (Supabase JWT verify stub initially).
5. Build `opportunities` models + CRUD endpoints.
6. Integrate frontend `.env` + `apiClient.ts` + first React Query hook.
7. Replace demo opportunity list with live data.
8. Add tests for opportunities (list/create/update) and run in CI.
9. Document in `README.md` new setup steps.

---
## Definition of Done (Incremental Feature)
- Code + tests + docs updated.
- Types consistent (TS + Pydantic models align semantically).
- Security: input validation + auth dependency wired.
- Observability: log at least request path + status + latency.
- No console errors in browser for integrated feature.

---
## Risks & Mitigations
| Risk | Mitigation |
|------|------------|
| Drift between `database.md` and models | Add checklist in PR template to confirm sync |
| Missing auth in local dev | Provide mock user dependency + clear warning banner |
| Overfetching / N+1 queries | Use eager loading patterns or selectinload |
| Large enum migration churn | Centralize enum creation early |
| Secret leakage | `.env` gitignored; review logs for accidental dumps |

---
## Future Enhancements (Backlog)
- Role-based permission matrix service.
- Full-text search (PG trigram / tsvector) for opportunities & contacts.
- Websocket push for notifications.
- Rate limiting (fastapi-limiter + Redis).
- S3-compatible object storage abstraction.
- Automated data retention & archiving jobs.

---
## Quick Reference (PowerShell)
```powershell
# Activate venv
.\.venv\Scripts\Activate.ps1

# Install backend deps (after file exists)
pip install -r backend\requirements.txt

# Run backend (dev)
uvicorn app.main:app --reload --port 8000

# Run frontend (in frontend folder)
npm install
npm run dev

# Set environment variable (session only)
$env:VITE_API_URL = "http://localhost:8000"
```

---
If anything in this guide becomes outdated, update it in the same PR as the code change.
