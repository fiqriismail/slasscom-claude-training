# TinyPM — Frontend Architecture

*Next.js 16 · TypeScript · shadcn/ui · TanStack Query · Vercel*

| | |
|---|---|
| **Version** | 1.0 |
| **Status** | Approved |
| **Date** | May 2026 |
| **Stack** | Next.js 16, React 19, TypeScript 5, Tailwind CSS v4 |
| **Deployment** | Vercel |
| **PRD Reference** | `docs/PRD_Project_Management_Tool.md` |

---

## Table of Contents

1. [Overview](#1-overview)
2. [Tech Stack](#2-tech-stack)
3. [Repository Layout](#3-repository-layout)
4. [Routing Structure](#4-routing-structure)
5. [Vertical Slice Architecture](#5-vertical-slice-architecture)
6. [Server vs Client Components](#6-server-vs-client-components)
7. [Authentication Flow](#7-authentication-flow)
8. [State Management & Data Fetching](#8-state-management--data-fetching)
9. [API Communication](#9-api-communication)
10. [UI System](#10-ui-system)
11. [Feature Slice Reference](#11-feature-slice-reference)
12. [Deployment & Environment](#12-deployment--environment)
13. [Development Setup](#13-development-setup)

---

## 1. Overview

The TinyPM frontend is a **Next.js 16 App Router** application served on **Vercel**. It is the sole client-facing layer of the product — all business logic and data persistence live in the FastAPI backend.

The frontend follows **vertical slice architecture**: code is organised by product feature domain (auth, projects, tasks, etc.) rather than by technical layer (components, hooks, utils). Each feature slice owns its own components, hooks, server actions, and API client calls.

### Key Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Rendering strategy | React Server Components + Client Components | RSC handles data-heavy reads server-side; Client Components own interactivity |
| State management | TanStack Query v5 + React `useState` | No Redux/Zustand; RSC handles reads, TanStack Query handles mutations + cache |
| Auth storage | `httpOnly` cookies | JWT never exposed to JavaScript; protects against XSS |
| API calls (reads) | RSC → FastAPI directly (server-to-server) | FastAPI URL hidden from browser; no CORS required |
| API calls (mutations) | Client Component → `/api/*` Next.js proxy → FastAPI | Single origin for browser requests; auth cookie forwarded automatically |
| Code organisation | Vertical slices under `features/` | Each domain is independently understandable and testable |

---

## 2. Tech Stack

| Package | Version | Purpose |
|---|---|---|
| `next` | 16.x (latest) | App Router, RSC, Turbopack dev bundler |
| `react` / `react-dom` | 19.x | UI runtime |
| `typescript` | 5.x (min 5.1) | Type safety |
| `tailwindcss` | v4 | Utility-first styling |
| `shadcn/ui` | latest | Component library (light theme) |
| `@tanstack/react-query` | v5 | Server state, mutations, optimistic updates |
| `@dnd-kit/core` + `@dnd-kit/sortable` | latest | Kanban drag-and-drop |
| `react-hook-form` | v7 | Form state management |
| `zod` | v3 | Schema validation (forms + API responses) |
| `lucide-react` | latest | Icon set |
| `date-fns` | v4 | Date formatting |
| `clsx` + `tailwind-merge` | latest | Conditional class helpers |

**Node.js requirement:** `>=20.9` (Next.js 16 minimum)

**Package manager:** `pnpm` (recommended for Vercel monorepo)

---

## 3. Repository Layout

The frontend lives in `/frontend` within the monorepo root.

```
frontend/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout — providers, fonts, metadata
│   ├── globals.css               # Tailwind base + shadcn/ui CSS variables
│   ├── (auth)/                   # Public route group (no sidebar)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   ├── verify-email/
│   │   │   └── page.tsx
│   │   └── reset-password/
│   │       ├── page.tsx          # Request reset form
│   │       └── confirm/page.tsx  # New password form
│   ├── (app)/                    # Protected route group (with sidebar)
│   │   ├── layout.tsx            # Auth guard + AppShell (sidebar + topbar)
│   │   ├── dashboard/
│   │   │   └── page.tsx          # "My Tasks" cross-project view (RSC)
│   │   ├── projects/
│   │   │   ├── page.tsx          # Workspace project list (RSC)
│   │   │   └── [projectId]/
│   │   │       ├── page.tsx      # Project detail — redirects to preferred view
│   │   │       ├── list/
│   │   │       │   └── page.tsx  # List view (RSC shell + Client table)
│   │   │       └── board/
│   │   │           └── page.tsx  # Board/Kanban view (RSC shell + Client board)
│   │   ├── settings/
│   │   │   ├── page.tsx          # Profile & notification settings
│   │   │   └── workspace/
│   │   │       └── page.tsx      # Workspace settings + members
│   │   └── billing/
│   │       └── page.tsx          # Plan overview + upgrade CTA
│   └── api/
│       └── [...route]/
│           └── route.ts          # Catch-all proxy to FastAPI
│
├── features/                     # Vertical slice domains
│   ├── auth/
│   ├── workspace/
│   ├── projects/
│   ├── tasks/
│   ├── board/
│   ├── comments/
│   ├── notifications/
│   └── billing/
│
├── components/
│   └── ui/                       # shadcn/ui auto-generated components
│
├── lib/
│   ├── api-client.ts             # Typed fetch wrapper (server + client)
│   ├── auth.ts                   # Cookie read/write, token helpers
│   └── query-client.ts           # TanStack Query client singleton
│
├── middleware.ts                 # JWT route guard
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. Routing Structure

Next.js 16 App Router with two **route groups**:

### `(auth)` — Public routes

No authentication required. Renders a minimal centered layout (no sidebar).

| Route | Page |
|---|---|
| `/login` | Email + password login |
| `/signup` | Account creation + workspace setup |
| `/verify-email` | Email verification landing |
| `/reset-password` | Request password reset |
| `/reset-password/confirm` | Set new password (token from email) |

### `(app)` — Protected routes

`(app)/layout.tsx` checks for a valid JWT cookie. If absent or expired, it redirects to `/login`. Renders the `AppShell` (sidebar navigation + topbar).

| Route | Page | Rendering |
|---|---|---|
| `/dashboard` | My Tasks — all tasks assigned to current user | RSC |
| `/projects` | Workspace project list | RSC |
| `/projects/[projectId]` | Redirects to preferred view (list/board) | RSC |
| `/projects/[projectId]/list` | List view | RSC + Client |
| `/projects/[projectId]/board` | Kanban board | RSC + Client |
| `/settings` | Profile + notifications | Client |
| `/settings/workspace` | Members + workspace settings | RSC + Client |
| `/billing` | Plan overview + upgrade | Client |

### Middleware

`middleware.ts` runs on every `/(app)/*` route:

```
Incoming request
  ├─ No access token cookie  →  redirect /login
  ├─ Valid token             →  forward request
  └─ Expired token           →  attempt refresh via /api/auth/refresh
       ├─ Refresh OK         →  set new cookies, forward
       └─ Refresh failed     →  clear cookies, redirect /login
```

---

## 5. Vertical Slice Architecture

Each **feature slice** under `features/` is self-contained:

```
features/<domain>/
├── components/     # React components specific to this feature
├── hooks/          # Custom hooks (TanStack Query wrappers)
├── actions/        # Next.js Server Actions (form submissions)
├── api.ts          # Typed functions that call FastAPI endpoints
├── schemas.ts      # Zod schemas for API request/response types
└── types.ts        # TypeScript types for this domain
```

### Slices

| Slice | Owns |
|---|---|
| `auth` | Login, signup, password reset, email verify forms; session hooks |
| `workspace` | Workspace settings, member list, invite flow |
| `projects` | Project list cards, create/edit/archive project modals |
| `tasks` | Task row (list view), quick-add bar, task detail drawer, inline edit |
| `board` | Kanban board, column, draggable task card, DnD logic |
| `comments` | Comment thread, composer, edit/delete controls |
| `notifications` | Toast notifications, notification preferences |
| `billing` | Plan comparison, upgrade modal, invoice list |

### Rules

- A slice **imports from `components/ui`** (shadcn/ui) and `lib/` only.
- A slice **does not import from another slice**. Cross-slice data is fetched independently.
- Shared business types (e.g., `Task`, `Project`) live in the slice that owns the domain (`tasks/types.ts`, `projects/types.ts`).

---

## 6. Server vs Client Components

### Decision Rule

> **Default to Server Components.** Add `"use client"` only when the component needs browser APIs, event handlers, React state, or TanStack Query hooks.

### Server Components (RSC)

Fetch data directly from FastAPI at request time using the access token from the cookie. No client-side waterfall.

| Component | Data fetched |
|---|---|
| `projects/page.tsx` | `GET /workspaces/{id}/projects` |
| `tasks/list/page.tsx` | `GET /projects/{id}/tasks` |
| `board/page.tsx` | `GET /projects/{id}/tasks` (grouped by status) |
| `dashboard/page.tsx` | `GET /users/me/tasks` |
| `settings/workspace/page.tsx` | `GET /workspaces/{id}/members` |

### Client Components

Annotated with `"use client"`. Handle all user interaction.

| Component | Why client |
|---|---|
| `KanbanBoard` | `@dnd-kit` drag-and-drop requires DOM events |
| `QuickAddTask` | Controlled input, TanStack Query mutation |
| `TaskInlineEdit` | Focus management, optimistic update |
| `CommentComposer` | Controlled textarea, mutation |
| `ProjectModal` | React Hook Form, modal state |
| `Sidebar` | Active route highlighting, collapse state |
| `NotificationToast` | Toast queue state |
| All auth forms | React Hook Form + server action |

### Passing Data

RSC fetches data and passes it as props to Client Components. Client Components use TanStack Query for subsequent mutations and refetches:

```tsx
// RSC: app/(app)/projects/[projectId]/board/page.tsx
const tasks = await fetchTasks(projectId, token)   // server-side

return <KanbanBoard initialTasks={tasks} projectId={projectId} />

// Client: features/board/components/KanbanBoard.tsx
"use client"
const { data: tasks } = useQuery({
  queryKey: ['tasks', projectId],
  queryFn: () => api.tasks.list(projectId),
  initialData: initialTasks,   // hydrated from RSC, no loading flash
})
```

---

## 7. Authentication Flow

### Token Storage

| Token | Storage | Lifetime | Set by |
|---|---|---|---|
| `access_token` | `httpOnly` cookie | 15 minutes | Next.js `/api/auth/login` route |
| `refresh_token` | `httpOnly` cookie | 7 days | Next.js `/api/auth/login` route |

Tokens are **never** exposed to JavaScript. The Next.js `/api/auth/*` routes act as the token custodian — they receive tokens from FastAPI and set them as `httpOnly; Secure; SameSite=Lax` cookies.

### Login Sequence

```
User submits LoginForm
  → POST /api/auth/login  (Next.js API route, same origin)
    → POST /api/v1/auth/login  (FastAPI)
      ← { access_token, refresh_token }
    ← Set-Cookie: access_token=...; httpOnly
    ← Set-Cookie: refresh_token=...; httpOnly
  ← 200 OK
→ router.push('/dashboard')
```

### Protected Request (RSC)

```
RSC page renders
  → reads access_token cookie (cookies() from next/headers)
  → fetch(`${FASTAPI_URL}/api/v1/projects`, {
      headers: { Authorization: `Bearer ${token}` }
    })
  → renders with data
```

### Token Refresh (Middleware)

```
Request hits /(app)/* route
  → middleware reads access_token cookie
  ├─ valid?    → pass through
  └─ expired?  → POST /api/auth/refresh (internally calls FastAPI /auth/refresh)
                 ├─ success → set new access_token cookie, pass through
                 └─ failure → delete cookies, redirect /login
```

---

## 8. State Management & Data Fetching

### Principles

- **No global state library** (no Redux, no Zustand, no Jotai).
- **RSC** handles all initial page data — zero client-side loading state on first render.
- **TanStack Query v5** manages client-side server state: mutations, cache invalidation, optimistic updates.
- **React `useState` / `useReducer`** for local UI state only (modal open, form inputs, sidebar collapse).

### TanStack Query Patterns

#### Query Keys Convention

```ts
// features/tasks/hooks/use-tasks.ts
export const taskKeys = {
  all:     ['tasks']                          as const,
  byProject: (pid: string) => ['tasks', pid]  as const,
  detail:    (tid: string) => ['tasks', 'detail', tid] as const,
  myTasks:   ()            => ['tasks', 'me'] as const,
}
```

#### Optimistic Update (status change / drag-and-drop)

```ts
const updateTask = useMutation({
  mutationFn: (update) => api.tasks.update(update),
  onMutate: async (update) => {
    await queryClient.cancelQueries({ queryKey: taskKeys.byProject(projectId) })
    const prev = queryClient.getQueryData(taskKeys.byProject(projectId))
    queryClient.setQueryData(taskKeys.byProject(projectId), (old) =>
      old.map(t => t.id === update.id ? { ...t, ...update } : t)
    )
    return { prev }
  },
  onError: (_err, _update, ctx) => {
    queryClient.setQueryData(taskKeys.byProject(projectId), ctx.prev)
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: taskKeys.byProject(projectId) })
  },
})
```

---

## 9. API Communication

### Two Paths

| Caller | Calls | Used for |
|---|---|---|
| Server Components | `FASTAPI_INTERNAL_URL` directly (server-to-server) | All read operations (initial page load) |
| Client Components | `/api/*` Next.js catch-all proxy (same origin) | All mutations and client-triggered reads |

### API Client (`lib/api-client.ts`)

A thin typed wrapper around `fetch` with two modes:

```ts
// Server-side: uses internal URL + cookie token
export async function serverFetch<T>(path: string, options?: RequestInit): Promise<T>

// Client-side: uses relative /api/* path (proxied to FastAPI)
export async function clientFetch<T>(path: string, options?: RequestInit): Promise<T>
```

### Proxy Route (`app/api/[...route]/route.ts`)

Forwards all `/api/*` requests from the browser to FastAPI, injecting the JWT from the cookie:

```ts
export async function GET(req: NextRequest, { params }) {
  const token = req.cookies.get('access_token')?.value
  const upstream = `${env.FASTAPI_INTERNAL_URL}/${params.route.join('/')}`
  return fetch(upstream, {
    headers: {
      ...req.headers,
      Authorization: `Bearer ${token}`,
    },
  })
}
// Same pattern for POST, PATCH, DELETE
```

### API Response Types

Every FastAPI endpoint has a corresponding Zod schema in the feature slice (`features/<domain>/schemas.ts`). Responses are parsed at the boundary so the rest of the app works with validated TypeScript types.

---

## 10. UI System

### shadcn/ui (Light Theme)

Components are installed via the shadcn CLI into `components/ui/`. The light theme is the default and the only theme shipped for v1.0. Customisation lives in `globals.css` CSS variables.

Key components used per feature:

| Feature | shadcn/ui Components |
|---|---|
| Navigation | `Sheet`, `Separator`, `Avatar`, `DropdownMenu` |
| Projects | `Card`, `Badge`, `Dialog`, `Form`, `Input`, `Select` |
| Tasks (list) | `Table`, `Checkbox`, `Popover`, `DatePicker`, `Select` |
| Tasks (board) | Custom `KanbanBoard` built with `@dnd-kit` + shadcn `Card` |
| Comments | `Avatar`, `Textarea`, `Button` |
| Settings | `Tabs`, `Switch`, `Form`, `Alert` |
| Billing | `Card`, `Badge`, `Button`, `Alert` |
| Global | `Toaster` (Sonner), `Skeleton`, `Tooltip`, `Command` |

### Tailwind CSS v4

Utility classes only — no custom CSS except the shadcn/ui CSS variable overrides. Responsive breakpoints: `sm` (640px) for tablet, `lg` (1024px) for desktop layout.

### Drag-and-Drop (`@dnd-kit`)

`@dnd-kit/core` + `@dnd-kit/sortable` power the Kanban board. Cards are draggable between status columns. On drop:

1. Optimistic update changes `task.status` in TanStack Query cache immediately (< 100ms visual feedback).
2. `PATCH /api/v1/tasks/{id}` fires in the background.
3. On error, the cache is rolled back and a toast is shown.

---

## 11. Feature Slice Reference

### `features/auth`

- **Components:** `LoginForm`, `SignupForm`, `ResetPasswordForm`, `VerifyEmailBanner`
- **Actions:** `loginAction`, `signupAction`, `resetPasswordAction` (Next.js Server Actions)
- **Hooks:** `useSession` (reads current user from cookie-decoded JWT)
- **API:** `auth.login()`, `auth.signup()`, `auth.refresh()`, `auth.logout()`

### `features/projects`

- **Components:** `ProjectList`, `ProjectCard`, `ProjectForm`, `ProjectMenu`, `ArchiveConfirm`
- **Hooks:** `useProjects()`, `useProject(id)`, `useCreateProject()`, `useArchiveProject()`
- **API:** `projects.list(workspaceId)`, `projects.get(id)`, `projects.create()`, `projects.update()`, `projects.archive()`

### `features/tasks`

- **Components:** `TaskRow`, `TaskDetailDrawer`, `QuickAddTask`, `TaskStatusSelect`, `AssigneeSelect`, `DueDatePicker`
- **Hooks:** `useTasks(projectId)`, `useMyTasks()`, `useCreateTask()`, `useUpdateTask()`, `useDeleteTask()`
- **API:** `tasks.list(projectId)`, `tasks.myTasks()`, `tasks.create()`, `tasks.update()`, `tasks.delete()`

### `features/board`

- **Components:** `KanbanBoard`, `KanbanColumn`, `KanbanCard`, `DragOverlay`
- **Hooks:** `useBoardDnd(projectId)` — encapsulates all `@dnd-kit` drag logic and optimistic mutations
- **API:** delegates to `features/tasks/api.ts`

### `features/comments`

- **Components:** `CommentThread`, `CommentItem`, `CommentComposer`, `CommentEditForm`
- **Hooks:** `useComments(taskId)`, `useCreateComment()`, `useEditComment()`, `useDeleteComment()`

### `features/workspace`

- **Components:** `MemberList`, `MemberRow`, `InviteModal`, `RemoveMemberConfirm`, `WorkspaceSettingsForm`
- **Hooks:** `useWorkspace()`, `useMembers()`, `useInvite()`, `useRemoveMember()`

### `features/billing`

- **Components:** `PlanCard`, `UpgradeModal`, `TierLimitBanner`, `InvoiceList`
- **Hooks:** `usePlan()`, `useUpgrade()`

---

## 12. Deployment & Environment

### Vercel Configuration

- **Framework preset:** Next.js (auto-detected)
- **Build command:** `pnpm build`
- **Root directory:** `frontend/`
- **Node.js version:** 20.x

### Environment Variables

| Variable | Description | Example |
|---|---|---|
| `FASTAPI_INTERNAL_URL` | Internal URL of FastAPI service (not exposed to browser) | `https://tinypm-api.railway.app` |
| `NEXT_PUBLIC_APP_URL` | Public URL of the Next.js app | `https://app.tinypm.io` |
| `JWT_SECRET` | Shared secret for JWT verification (must match backend) | — |
| `COOKIE_DOMAIN` | Cookie domain for auth cookies | `.tinypm.io` |

> `FASTAPI_INTERNAL_URL` is **server-only** — never prefixed with `NEXT_PUBLIC_`. It is never sent to the browser.

---

## 13. Development Setup

```bash
# From monorepo root
cd frontend

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local

# Run dev server (Turbopack)
pnpm dev
# → http://localhost:3000
```

### Required `.env.local` keys

```env
FASTAPI_INTERNAL_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=dev-secret-change-in-production
COOKIE_DOMAIN=localhost
```

### shadcn/ui — Adding New Components

```bash
pnpm dlx shadcn@latest add <component-name>
# Components are placed in components/ui/ automatically
```

---

*— End of Frontend Architecture Document —*
