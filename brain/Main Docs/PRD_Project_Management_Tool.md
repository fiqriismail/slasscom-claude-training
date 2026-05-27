# Product Requirements Document — Project Management Tool

*A fast, affordable, no-clutter web app for small teams*

| | |
|---|---|
| **Version** | 1.0 (Draft) |
| **Status** | For Review |
| **Date** | May 2026 |
| **Target Release** | v1.0 — 2-month build, 4 developers |
| **Owner** | Product (to be assigned) |

---

## Table of Contents

1. [Document Purpose & Overview](#1-document-purpose--overview)
2. [Problem Statement & Opportunity](#2-problem-statement--opportunity)
3. [Competitive Landscape](#3-competitive-landscape)
4. [Target Users & Personas](#4-target-users--personas)
5. [Jobs-to-be-Done Framing](#5-jobs-to-be-done-framing)
6. [Scope — v1.0](#6-scope--v10)
7. [Functional Requirements](#7-functional-requirements)
8. [Subscription Tiers & Pricing Model](#8-subscription-tiers--pricing-model)
9. [Non-Functional Requirements](#9-non-functional-requirements)
10. [Success Metrics](#10-success-metrics)
11. [Release Plan — 2-Month Build](#11-release-plan--2-month-build)
12. [Risks & Assumptions](#12-risks--assumptions)
13. [Open Questions](#13-open-questions)
- [Appendix A — Technical Approach (Informational)](#appendix-a--technical-approach-informational)
- [Appendix B — Glossary](#appendix-b--glossary)

---

## 1. Document Purpose & Overview

This Product Requirements Document (PRD) defines the goals, scope, and requirements for version 1.0 of a web-based project management tool aimed at small businesses. It is the shared reference for product, design, and engineering during the 2-month build.

**Product summary.** A simple, affordable, web-based project management tool that lets small teams organise work into projects and tasks, view that work as a list or a Kanban board, assign and track it, and discuss it through comments — without the cost or complexity of enterprise-grade suites.

**Product vision.** Most project management tools have grown into sprawling "do-everything" platforms. Small teams pay for — and are overwhelmed by — features they never use. This product takes the opposite bet: do the essentials of project management exceptionally well, keep the interface fast and uncluttered, and price it so that a growing small team is never punished for adding people.

### 1.1 Goals

- Ship a focused, genuinely usable project management web app within 2 months.
- Win on two fronts where incumbents are weak for small teams: price and user experience.
- Establish a commercial foundation with three subscription tiers (Free, Starter, Pro).
- Build a clean core (projects, tasks, List + Board views, assignments, comments) that later releases can extend without rework.

### 1.2 Non-Goals (for v1.0)

Explicitly out of scope for this release, to protect the timeline and the simplicity of the product:

- Calendar view, Gantt charts, or timeline views (planned for a later release).
- Time tracking, whiteboards, documents/wikis, built-in chat, or AI features.
- Native mobile apps (the product is responsive web only).
- Third-party integrations beyond transactional email (e.g. Slack, calendar sync, public API).
- Advanced reporting dashboards, guest/client share links, and automation rules.

---

## 2. Problem Statement & Opportunity

### 2.1 The Problem

Small businesses (teams of roughly 1–10 people) need to coordinate work, but the tools available to them are built for, and priced for, much larger organisations. This creates two concrete pain points that this product directly targets:

**Pain Point A — Complexity.** Leading tools have become "everything apps," bundling dozens of modules. A small team that simply wants to track tasks faces a steep learning curve, a cluttered interface, and lengthy onboarding. The tool becomes another thing to manage rather than a tool that helps them manage.

**Pain Point B — Cost.** Per-seat pricing on capable tiers adds up quickly, and the cheapest plans are often too limited to be useful. Small teams feel they are over-paying for capability they will never use, and feel penalised financially each time they add a teammate.

### 2.2 The Opportunity

There is room for a tool that deliberately stays small in surface area but excellent in execution. By focusing on the core project management loop and a clean, fast interface — and by pricing for small teams rather than enterprises — the product can serve customers who currently feel poorly served by both the bloated incumbents and the overly bare free tools.

---

## 3. Competitive Landscape

The project management category is large and mature. The table below summarises how major competitors are positioned and where each leaves an opening for a simple, affordable tool for small teams.

| Competitor | Positioning / Strength | Weakness for Small Teams | Our Opening |
|---|---|---|---|
| **ClickUp** | Positions itself as an "everything app" — tasks, docs, chat, AI agents, time tracking and more in one product. | Very broad and feature-dense; can overwhelm small teams and carries a steep learning curve. | Deliberate simplicity and a fast, focused core. |
| **Asana** | Polished, well-known work-management tool with strong workflow features. | Capable tiers get expensive per seat; more structure than a tiny team needs. | Lower price and gentler learning curve. |
| **Trello** | Simple, loved Kanban-board tool; easy to start. | Board-centric; list/structure and project organisation feel limited as work grows. | Board AND list as first-class equals, with real project structure. |
| **Monday.com** | Highly visual, customisable work platform. | Pricing and configurability can feel heavy for a 1–10 person team. | Opinionated defaults — useful out of the box, no setup project. |
| **Notion** | Flexible docs-and-databases workspace. | Not a purpose-built PM tool; teams must build their own system. | Purpose-built task tracking that works immediately. |

**Competitive summary.** The incumbents compete on breadth. This product competes on focus, speed, ease of use, and price for small teams. The strategy is not to out-feature ClickUp, but to be the tool a small team can adopt in an afternoon and afford as it grows.

---

## 4. Target Users & Personas

Primary audience: small businesses generally, with teams of approximately 1 to 10 people. These teams typically have no dedicated project manager and no IT function; the people using the tool are the same people doing the work.

### 4.1 Personas

#### Persona 1 — The Owner / Team Lead ("Maya")

- Runs a small business or leads a small team; wears many hats.
- Job to be done: "Help me see what everyone is working on without calling a meeting."
- Needs: quick visibility into status, the ability to set up a project in minutes, confidence nothing is slipping.
- Frustrations: tools that need configuration before they are useful; paying enterprise prices.

#### Persona 2 — The Team Member ("Sam")

- A contributor — designer, developer, marketer, operations — doing the actual work.
- Job to be done: "Help me move a task from idea to done without twelve clicks."
- Needs: a clear view of what is assigned to them, a fast way to update status, simple discussion on a task.
- Frustrations: cluttered interfaces, slow tools, notification noise.

#### Persona 3 — The New Joiner ("Alex")

- Recently joined the team; needs to become productive immediately.
- Job to be done: "Help me get productive in minutes, not days."
- Needs: an interface understandable without training; an obvious view of their responsibilities.
- Frustrations: long onboarding, tools that assume prior product knowledge.

---

## 5. Jobs-to-be-Done Framing

Requirements in this PRD are derived from the core jobs a small team "hires" a project management tool to do. The table records which jobs v1.0 addresses and which are deferred.

| # | Job-to-be-Done | How v1.0 Addresses It | v1.0 Status |
|---|---|---|---|
| J1 | "Help me see what everyone is working on without calling a meeting." | List & Board views, assignees, statuses, project overview. | **In scope** |
| J2 | "Help me get a new person productive in minutes, not days." | Minimal-setup onboarding, opinionated defaults, clean UI. | **In scope** |
| J3 | "Help me track work without per-seat prices that punish growth." | Tiers gated on project/task volume, not seats. | **In scope (pricing)** |
| J4 | "Help me move a task from idea to done without twelve clicks." | Fast create/assign/update loop; quick-add; inline editing. | **In scope** |
| J5 | "Help me show a client progress without giving them a login." | Not addressed in v1.0. | Deferred |

---

## 6. Scope — v1.0

### 6.1 In Scope

- User accounts and authentication (email / password).
- Workspaces — a single shared space per team, with member invitations.
- Projects — create, edit, archive.
- Tasks — create, edit, assign, set status, set due date, delete.
- Two task views: List view and Board (Kanban) view.
- Comments on tasks.
- Email notifications for key events.
- Three subscription tiers (Free, Starter, Pro) gated on project/task volume.
- Responsive web interface (desktop-first, usable on tablet/mobile browsers).

### 6.2 Out of Scope (Deferred)

- Calendar view — highest-priority addition for the next release.
- Calendar sync, Slack and other third-party integrations, public API.
- Google or other social sign-in.
- Gantt/timeline, time tracking, documents, whiteboards, chat, AI.
- Guest/client share links, advanced reporting, automation rules.
- Native mobile applications.

---

## 7. Functional Requirements

Requirements are grouped by feature area. Each has an ID, a priority (P0 = must-have for launch, P1 = should-have, P2 = nice-to-have), and a description framed as a user-facing capability with its rationale.

### 7.1 Accounts & Authentication

| ID | Requirement | Priority | Why |
|---|---|---|---|
| AUTH-1 | Users can sign up with email and password. | P0 | Entry point to the product; email/password keeps v1 scope minimal. |
| AUTH-2 | Users can log in, log out, and stay logged in across sessions. | P0 | Core account lifecycle. |
| AUTH-3 | Users can reset a forgotten password via an emailed link. | P0 | Prevents lockout; expected baseline. |
| AUTH-4 | Users verify their email address after sign-up. | P1 | Reduces spam accounts; supports reliable notifications. |
| AUTH-5 | Users can edit their profile (name, password) and delete their account. | P1 | Basic account control and data-rights hygiene. |

### 7.2 Workspace & Team

| ID | Requirement | Priority | Why |
|---|---|---|---|
| TEAM-1 | On first sign-up a user creates a workspace; they become its admin. | P0 | Workspace is the container for all projects and members. |
| TEAM-2 | Admins can invite members by email; invitees join via an emailed link. | P0 | Collaboration requires a team in the workspace. |
| TEAM-3 | Two roles: Admin (manage members, billing, projects) and Member (work on projects). | P0 | Minimal role model — enough control without complexity. |
| TEAM-4 | Admins can remove members from the workspace. | P1 | Needed when people leave the team. |

### 7.3 Projects

| ID | Requirement | Priority | Why |
|---|---|---|---|
| PROJ-1 | Users can create a project with a name, optional description, and colour/icon. | P0 | Projects are the primary unit of organisation. |
| PROJ-2 | Users can view a list of all projects in the workspace. | P0 | Primary navigation surface. |
| PROJ-3 | Users can edit and archive a project; archived projects are hidden but recoverable. | P0 | Keeps the workspace tidy without destructive deletes. |
| PROJ-4 | Each project shows a count of tasks and their status breakdown. | P1 | Supports J1 — at-a-glance status without opening the project. |

### 7.4 Tasks

| ID | Requirement | Priority | Why |
|---|---|---|---|
| TASK-1 | Users can create a task within a project with a title (description, assignee, due date, status optional). | P0 | The core object of the product. |
| TASK-2 | A quick-add control lets users create a task in one step from the project view. | P0 | Supports J4 — minimal clicks from idea to created task. |
| TASK-3 | Tasks have a status from a fixed set: To Do, In Progress, Done. | P0 | Opinionated default; powers the Board columns; no setup needed. |
| TASK-4 | Users can assign a task to one workspace member. | P0 | Establishes ownership; supports J1. |
| TASK-5 | Users can set a due date on a task. | P0 | Basic time expectation; foundation for the future Calendar view. |
| TASK-6 | Users can edit task fields inline and delete a task (with confirmation). | P0 | Fast editing supports J4; confirmation prevents accidental loss. |
| TASK-7 | Users can filter and sort tasks (by assignee, status, due date). | P1 | Helps a member focus on "my work"; supports J1. |
| TASK-8 | A "My Tasks" view shows all tasks assigned to the current user across projects. | P1 | Directly serves Persona "Sam" and the new joiner "Alex." |

### 7.5 Views

| ID | Requirement | Priority | Why |
|---|---|---|---|
| VIEW-1 | List view: tasks shown as rows with key fields, supporting inline edit. | P0 | Best for scanning and bulk-updating work. |
| VIEW-2 | Board (Kanban) view: columns by status, with drag-and-drop between columns. | P0 | Best for visualising flow; updating status by dragging supports J4. |
| VIEW-3 | Users can switch between List and Board on the same project; choice is remembered. | P0 | Both views are first-class; respects user preference. |
| VIEW-4 | Calendar view. | P2 — deferred | Planned for the release after v1.0; due-date data model anticipates it. |

### 7.6 Comments & Collaboration

| ID | Requirement | Priority | Why |
|---|---|---|---|
| COMM-1 | Users can post text comments on a task; comments show author and timestamp. | P0 | Keeps task discussion in context, not scattered across email/chat. |
| COMM-2 | Users can edit and delete their own comments. | P1 | Correcting mistakes is an expected baseline. |

### 7.7 Notifications

| ID | Requirement | Priority | Why |
|---|---|---|---|
| NOTI-1 | Email a user when a task is assigned to them. | P0 | Without this the product feels inert; drives users back in. |
| NOTI-2 | Email a task's assignee when a comment is added to that task. | P1 | Keeps discussion moving without forcing users to poll the app. |
| NOTI-3 | Users can turn email notifications on or off in settings. | P1 | Prevents notification fatigue; respects user control. |
| NOTI-4 | In-app notification centre. | P2 — deferred | Email is sufficient for v1.0; revisit later. |

---

## 8. Subscription Tiers & Pricing Model

The product is a commercial SaaS with three tiers: Free, Starter, and Pro. In line with the cost pain point (B) and Job J3, tiers are differentiated primarily by the number of projects and tasks — not by the number of team members. Small teams are never charged more simply for adding people, which is a deliberate point of difference from per-seat competitors.

> **Note:** the figures below are placeholders to define the structure. Final limits and prices should be confirmed with market research and a willingness-to-pay study before launch.

| Dimension | Free | Starter | Pro |
|---|---|---|---|
| **Intended for** | Trying the product; very small or occasional use. | An active small team with several projects. | A growing team running many projects at once. |
| **Active projects** | Up to 2 | Up to 15 | Unlimited |
| **Tasks per project** | Up to 50 | Up to 500 | Unlimited |
| **Team members** | Up to 10 | Up to 10 | Up to 10 |
| **List & Board views** | Included | Included | Included |
| **Email notifications** | Included | Included | Included |
| **Price** | Free forever | Low flat monthly fee (TBC) | Higher flat monthly fee (TBC) |

### 8.1 Billing Requirements

| ID | Requirement | Priority | Why |
|---|---|---|---|
| BILL-1 | New workspaces start on the Free tier with no payment required. | P0 | Low-friction entry; supports the signups goal. |
| BILL-2 | Admins can upgrade to Starter or Pro and pay via an integrated payment provider. | P0 | Required to earn revenue. |
| BILL-3 | The app enforces tier limits and clearly prompts an upgrade when a limit is reached. | P0 | Makes the tiers meaningful; drives conversion. |
| BILL-4 | Admins can view invoices, change plan, and cancel; cancellation downgrades to Free. | P1 | Standard billing self-service; builds trust. |

---

## 9. Non-Functional Requirements

### 9.1 Usability

- A new user can create a project and their first task within 3 minutes of sign-up, without documentation — the practical test of the simplicity wedge (J2).
- The interface is uncluttered, with a consistent layout and a small, predictable set of actions per screen.
- Every primary action (create task, change status, assign) is reachable in two clicks or fewer.

### 9.2 Performance

- Core pages (project list, List view, Board view) reach interactive state in under 2 seconds on a typical broadband connection.
- Common actions — creating a task, changing a status, dragging a card — reflect in the UI in under 300 ms (optimistic update where appropriate).
- Views remain responsive with a project of up to 500 tasks (the Starter ceiling).

### 9.3 Reliability

- Target uptime of 99.5% or better for the web application.
- Automated daily backups of all customer data, with a tested restore procedure.

### 9.4 Security & Privacy

- All traffic served over HTTPS; passwords stored only as salted hashes.
- Strict workspace isolation — a user can only ever access data in workspaces they belong to.
- Account and workspace deletion remove the associated data within a defined retention window.
- Handling of personal data follows applicable data-protection regulations.

### 9.5 Compatibility

- Supports current versions of mainstream desktop browsers (Chrome, Edge, Firefox, Safari).
- Responsive layout remains usable on tablet and mobile browser widths, even though native apps are out of scope.

### 9.6 Accessibility

- Aim to meet WCAG 2.1 AA for core flows: sufficient colour contrast, keyboard navigability, and meaningful labels.

---

## 10. Success Metrics

Success for v1.0 is measured against a primary metric and a set of supporting metrics. The primary metric reflects the chosen launch focus on top-of-funnel growth; the supporting metrics exist to verify that the product itself — not just the marketing — is working.

### 10.1 Primary Metric

**Sign-ups / top-of-funnel growth.** The number of new user accounts and new workspaces created per week, and its growth trend over the period following launch.

### 10.2 Supporting Metrics

These should be tracked alongside sign-ups. They are deliberately included because sign-up volume alone measures marketing reach, not whether the product delivers on its simplicity-and-value promise.

| Metric | Definition | What It Tells Us |
|---|---|---|
| Activation rate | Share of new workspaces that create at least one project and one task and invite at least one member. | Whether the "basics done excellently" promise actually lands. |
| Free → paid conversion | Share of Free workspaces that upgrade to Starter or Pro within 30 days. | Whether the pricing model and tier limits are well calibrated. |
| Week-1 retention | Share of new workspaces with an active session in the week after sign-up. | Whether the product earns a place in the team's routine. |
| Time to first task | Median time from sign-up to creating the first task. | A direct measure of onboarding friction (J2). |

**Recommendation.** Treat sign-ups as the headline number, but review activation rate and time-to-first-task at the same cadence. If sign-ups are healthy while activation is weak, the issue is the product experience, not the funnel — and that is exactly the signal this product's strategy depends on.

---

## 11. Release Plan — 2-Month Build

Indicative milestone plan for a team of 4 developers across roughly 8 weeks. It is a planning aid for the PRD, not a committed engineering schedule; sequencing should be confirmed by the team.

| Phase | Timeframe | Focus |
|---|---|---|
| Foundation | Weeks 1–2 | Accounts and authentication, workspace creation and invitations, core data model, project create/list/edit/archive. |
| Core loop | Weeks 3–4 | Tasks (create, assign, status, due date, edit, delete), quick-add, and the List view with inline editing. |
| Board & collaboration | Weeks 5–6 | Board (Kanban) view with drag-and-drop, view switching, comments, "My Tasks", and email notifications. |
| Commercialise & harden | Weeks 7–8 | Subscription tiers, payment integration, tier-limit enforcement and upgrade prompts, polish, performance, accessibility, QA, and launch preparation. |

**Scope risk.** The timeline is achievable only if scope holds. If the schedule comes under pressure, the recommended order of cuts is: P2 items first, then P1 items (e.g. filtering, comment editing, email verification), protecting the P0 core loop and billing. Adding deferred features such as Calendar view during this window would put the launch at risk.

---

## 12. Risks & Assumptions

### 12.1 Key Risks

| Risk | Description | Mitigation |
|---|---|---|
| Crowded market | Established competitors have strong brand recognition and free tiers. | Compete on focus, speed, ease, and small-team pricing — not on breadth. |
| Scope creep | Pressure to add features erodes the timeline and the simplicity wedge. | Hold the line on Non-Goals; enforce the P0/P1/P2 cut order. |
| Signups without activation | Marketing drives sign-ups but users do not adopt the product. | Track activation and time-to-first-task from day one; act on weak signals. |
| Pricing miscalibration | Tier limits or prices are set too high or too low for the target customer. | Validate limits/prices with research before launch; revisit post-launch. |
| Timeline pressure | Two months with four developers is tight for a commercial product. | Keep v1 scope minimal; defer Calendar and integrations explicitly. |

### 12.2 Assumptions

- Small businesses are willing to adopt a newer tool if it is clearly simpler and cheaper than incumbents.
- Project/task-volume limits are an acceptable basis for tiering for the target customer.
- Email/password authentication is sufficient for v1.0; social sign-in can follow later.
- The four-developer team can deliver the P0 scope within the 8-week window.
- A responsive web app meets v1.0 needs; native mobile apps are not required at launch.

---

## 13. Open Questions

Items to resolve with stakeholders before or during the build:

1. What are the final price points for the Starter and Pro tiers, and the exact project/task limits per tier?
2. Which payment provider will be used, and which currencies and billing periods (monthly only, or monthly and annual) will be supported at launch?
3. Should email verification (AUTH-4) be a hard gate before product access, or a soft prompt?
4. Is a single fixed status set (To Do / In Progress / Done) acceptable for v1.0, or is a near-term need for custom statuses anticipated?
5. What is the data-retention window after account or workspace deletion?
6. Which markets/regions are targeted at launch, and do they impose specific compliance requirements?

---

## Appendix A — Technical Approach (Informational)

Per the decision to keep this PRD focused on the "what" and "why," no technology stack is mandated. The choice of frameworks, languages, hosting, and database is delegated to the engineering team, provided the solution satisfies the non-functional requirements in Section 9 — in particular performance, reliability, security, and browser compatibility.

The only architectural expectations implied by this document are: a web-accessible application, a persistent data store with daily backups, integration with a transactional email service, and integration with a payment provider for subscription billing.

---

## Appendix B — Glossary

| Term | Definition |
|---|---|
| Workspace | The shared space for one team; contains members and projects. Billing applies at the workspace level. |
| Project | A container for related tasks within a workspace. |
| Task | The core unit of work: has a title, status, and optional assignee, due date, description, and comments. |
| List view | A view presenting a project's tasks as rows for scanning and inline editing. |
| Board view | A Kanban-style view with columns by status and drag-and-drop between them. |
| JTBD | Jobs-to-be-Done: a framing that defines requirements by the outcome a user is trying to achieve. |
| P0 / P1 / P2 | Priority levels: P0 must-have for launch, P1 should-have, P2 nice-to-have / deferrable. |

---

*— End of Document —*
