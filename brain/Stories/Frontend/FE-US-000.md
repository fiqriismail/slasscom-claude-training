---
tags: [frontend, setup]
id: FE-US-000
title: Frontend Project Setup (Next.js / React)
status: Draft
priority: P0
prd_ref: SETUP-FE
epic: Foundation
story_points: TBD
sprint: 1
---

## User Story
As the **engineering team**, I want to **initialise the Next.js frontend project with all dependencies, folder structure, routing groups, core utilities, and local tooling configured**,  
so that **every feature story can be built on a consistent, working foundation from day one**.

## Acceptance Criteria

### Project Initialisation
- [ ] Next.js 16 project bootstrapped with the App Router, TypeScript, and Tailwind CSS v4
- [ ] `pnpm` used as the package manager; `pnpm-lock.yaml` committed to the repo
- [ ] All production dependencies installed:
  - `next@16`, `react@19`, `react-dom@19`, `typescript@5`
  - `tailwindcss@v4`, `@tanstack/react-query@v5`
  - `@dnd-kit/core`, `@dnd-kit/sortable`
  - `react-hook-form@v7`, `zod@v3`
  - `lucide-react`, `date-fns@v4`, `clsx`, `tailwind-merge`
  - `sonner` (toast notifications)
- [ ] `pnpm install` completes cleanly in a fresh checkout

### shadcn/ui Configuration
- [ ] `shadcn/ui` initialised via `pnpm dlx shadcn@latest init` with **light theme** and CSS variables enabled
- [ ] `components/ui/` directory created and contains all base components needed across features:
  `button`, `card`, `dialog`, `input`, `select`, `textarea`, `badge`, `avatar`,
  `dropdown-menu`, `popover`, `calendar`, `table`, `tabs`, `switch`, `skeleton`,
  `sheet`, `tooltip`, `command`, `separator`
- [ ] `globals.css` contains Tailwind base and shadcn/ui CSS variable overrides (light theme)
- [ ] `tailwind.config.ts` is correctly configured for App Router paths and shadcn/ui

### Directory Structure
- [ ] `app/layout.tsx` — root layout with `TanStackQueryProvider`, Sonner `<Toaster />`, and font configuration
- [ ] `app/(auth)/` route group with stub pages: `login/`, `signup/`, `reset-password/`, `verify-email/`, `invite/[token]/`
- [ ] `app/(app)/` route group with `layout.tsx` (auth guard + `AppShell`) and stub pages: `dashboard/`, `projects/`, `settings/`, `billing/`
- [ ] `app/(app)/projects/[projectId]/` with stub `page.tsx`, `list/page.tsx`, `board/page.tsx`
- [ ] `app/api/[...route]/route.ts` — catch-all proxy to FastAPI (GET, POST, PATCH, DELETE, PUT)
- [ ] `features/` directory with one sub-folder per domain: `auth`, `workspace`, `projects`, `tasks`, `board`, `comments`, `notifications`, `billing`
- [ ] Each feature slice folder contains stub files: `components/`, `hooks/`, `actions/`, `api.ts`, `schemas.ts`, `types.ts`

### Core Utilities
- [ ] `lib/api-client.ts` exports `serverFetch<T>()` (server-to-server with cookie token) and `clientFetch<T>()` (proxied via `/api/*`)
- [ ] `lib/auth.ts` exports helpers: `getTokenFromCookie()`, `setAuthCookies()`, `clearAuthCookies()`
- [ ] `lib/query-client.ts` exports a singleton `QueryClient` for use in the client provider

### Middleware
- [ ] `middleware.ts` runs on all `/(app)/*` routes
- [ ] Requests with no `access_token` cookie redirect to `/login`
- [ ] Requests with a valid token pass through
- [ ] Requests with an expired token attempt a refresh via the `/api/auth/refresh` proxy route; on success new cookies are set and the request proceeds; on failure cookies are cleared and the request redirects to `/login`
- [ ] `middleware.ts` matcher excludes static files and public routes (`/(auth)/*`, `/api/auth/*`)

### API Proxy Route
- [ ] `app/api/[...route]/route.ts` forwards all browser-originated requests to `FASTAPI_INTERNAL_URL`
- [ ] JWT `access_token` cookie is injected as the `Authorization: Bearer` header on every proxied request
- [ ] All HTTP methods handled: GET, POST, PATCH, PUT, DELETE
- [ ] Request body and headers (except host) forwarded correctly

### TanStack Query Provider
- [ ] `app/layout.tsx` wraps the app in `<QueryClientProvider client={queryClient}>`
- [ ] `ReactQueryDevtools` included in development builds only
- [ ] Default `staleTime: 30_000` and `retry: 1` configured on the shared `QueryClient`

### Configuration & Environment
- [ ] `.env.example` documents all required environment variables:
  `FASTAPI_INTERNAL_URL`, `NEXT_PUBLIC_APP_URL`, `JWT_SECRET`, `COOKIE_DOMAIN`
- [ ] `next.config.ts` configured with `serverExternalPackages` if needed; no `src/` directory
- [ ] `tsconfig.json` configured with strict mode, path aliases (`@/` → project root), and App Router settings

### AppShell (Layout Shell)
- [ ] `app/(app)/layout.tsx` checks for a valid session and redirects to `/login` if absent
- [ ] `AppShell` component renders: collapsible sidebar with workspace name + nav links, topbar with user avatar + dropdown (Profile, Settings, Logout)
- [ ] Nav links: Dashboard, Projects, Settings, Billing
- [ ] Active route highlighted in sidebar
- [ ] Sidebar collapses on mobile (uses shadcn/ui `Sheet`)

### Developer Experience
- [ ] `pnpm dev` starts the Turbopack dev server at `http://localhost:3000`
- [ ] `pnpm build` completes with zero TypeScript errors and zero ESLint errors
- [ ] `pnpm lint` runs ESLint with the Next.js recommended config
- [ ] `README.md` inside `frontend/` documents the full local setup in ≤ 8 commands (see ARCH §13)
- [ ] New shadcn/ui components can be added with `pnpm dlx shadcn@latest add <component>`

### Vercel Deployment
- [ ] `vercel.json` (or Vercel project settings) sets root directory to `frontend/`, build command to `pnpm build`, and Node.js version to 20.x
- [ ] All required environment variables documented and ready to be set in the Vercel dashboard

## Technical Notes
- Architecture reference: [[ARCH_Frontend]]
- Stack: Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui (light theme), TanStack Query v5, @dnd-kit, react-hook-form, zod
- Deployment target: Vercel
- All feature stories (FE-US-001 → FE-US-031) depend on this setup being complete first
- shadcn/ui light theme is mandatory per project conventions
- Vertical slice structure under `features/` must be in place before any feature slice is implemented

## Dependencies
- [[BE-US-000]] — backend must be running locally for the API proxy and auth flow to work end-to-end during development
