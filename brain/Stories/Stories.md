# TinyPM — User Stories Index

> All stories start at **Draft** status. Stories are split by layer: `frontend/` for UI, `backend/` for API/service.

## Status Legend

| Status | Meaning |
|--------|---------|
| Draft | Written, not yet refined |
| Ready | Refined, estimated, ready to pick up |
| InProgress | Actively being developed |
| QA Ready | Dev complete, awaiting QA |
| QA Done | QA passed |
| Done | Merged and deployed |

---

## Frontend Stories

| ID | Title | Epic | Priority | PRD Ref | Status |
|----|-------|------|----------|---------|--------|
| [FE-US-000](frontend/FE-US-000.md) | Frontend Project Setup (Next.js / React) | Foundation | P0 | SETUP-FE | Draft |
| [FE-US-001](frontend/FE-US-001.md) | User Sign Up with Email and Password | Authentication | P0 | AUTH-1 | Draft |
| [FE-US-002](frontend/FE-US-002.md) | Login, Logout and Persistent Session | Authentication | P0 | AUTH-2 | Draft |
| [FE-US-003](frontend/FE-US-003.md) | Password Reset Flow | Authentication | P0 | AUTH-3 | Draft |
| [FE-US-004](frontend/FE-US-004.md) | Email Verification Banner | Authentication | P1 | AUTH-4 | Draft |
| [FE-US-005](frontend/FE-US-005.md) | Profile Edit and Account Deletion | Authentication | P1 | AUTH-5 | Draft |
| [FE-US-006](frontend/FE-US-006.md) | Workspace Creation on Sign Up | Workspace | P0 | TEAM-1 | Draft |
| [FE-US-007](frontend/FE-US-007.md) | Invite Members to Workspace | Workspace | P0 | TEAM-2 | Draft |
| [FE-US-008](frontend/FE-US-008.md) | Role Display and Access Control | Workspace | P0 | TEAM-3 | Draft |
| [FE-US-009](frontend/FE-US-009.md) | Remove Member from Workspace | Workspace | P1 | TEAM-4 | Draft |
| [FE-US-010](frontend/FE-US-010.md) | Create Project Form | Projects | P0 | PROJ-1 | Draft |
| [FE-US-011](frontend/FE-US-011.md) | Project List Page | Projects | P0 | PROJ-2 | Draft |
| [FE-US-012](frontend/FE-US-012.md) | Edit and Archive Project | Projects | P0 | PROJ-3 | Draft |
| [FE-US-013](frontend/FE-US-013.md) | Project Card Task Count and Status Breakdown | Projects | P1 | PROJ-4 | Draft |
| [FE-US-014](frontend/FE-US-014.md) | Create Task Form (Full) | Tasks | P0 | TASK-1 | Draft |
| [FE-US-015](frontend/FE-US-015.md) | Quick Add Task Bar | Tasks | P0 | TASK-2 | Draft |
| [FE-US-016](frontend/FE-US-016.md) | Task Status Select | Tasks | P0 | TASK-3 | Draft |
| [FE-US-017](frontend/FE-US-017.md) | Assignee Select | Tasks | P0 | TASK-4 | Draft |
| [FE-US-018](frontend/FE-US-018.md) | Due Date Picker | Tasks | P0 | TASK-5 | Draft |
| [FE-US-019](frontend/FE-US-019.md) | Inline Edit and Delete Task | Tasks | P0 | TASK-6 | Draft |
| [FE-US-020](frontend/FE-US-020.md) | Filter and Sort Tasks | Tasks | P1 | TASK-7 | Draft |
| [FE-US-021](frontend/FE-US-021.md) | My Tasks View | Tasks | P1 | TASK-8 | Draft |
| [FE-US-022](frontend/FE-US-022.md) | List View | Views | P0 | VIEW-1 | Draft |
| [FE-US-023](frontend/FE-US-023.md) | Board (Kanban) View | Views | P0 | VIEW-2 | Draft |
| [FE-US-024](frontend/FE-US-024.md) | View Switching and Preference | Views | P0 | VIEW-3 | Draft |
| [FE-US-025](frontend/FE-US-025.md) | Comment Thread and Composer | Comments | P0 | COMM-1 | Draft |
| [FE-US-026](frontend/FE-US-026.md) | Edit and Delete Own Comment | Comments | P1 | COMM-2 | Draft |
| [FE-US-027](frontend/FE-US-027.md) | Email Notification Toggle in Settings | Notifications | P1 | NOTI-3 | Draft |
| [FE-US-028](frontend/FE-US-028.md) | Upgrade Flow (Plan Selection and Checkout) | Billing | P0 | BILL-2 | Draft |
| [FE-US-029](frontend/FE-US-029.md) | Tier Limit Banner and Upgrade Prompt | Billing | P0 | BILL-3 | Draft |
| [FE-US-030](frontend/FE-US-030.md) | Billing Self-Service Page | Billing | P1 | BILL-4 | Draft |
| [FE-US-031](frontend/FE-US-031.md) | Accept Workspace Invitation Page | Workspace | P0 | TEAM-2 | Draft |

---

## Backend Stories

| ID | Title | Epic | Priority | PRD Ref | Status |
|----|-------|------|----------|---------|--------|
| [BE-US-000](backend/BE-US-000.md) | Backend Project Setup (Python / FastAPI) | Foundation | P0 | SETUP-BE | Draft |
| [BE-US-001](backend/BE-US-001.md) | User Sign Up API | Authentication | P0 | AUTH-1 | Draft |
| [BE-US-002](backend/BE-US-002.md) | Login, Logout and Token Refresh API | Authentication | P0 | AUTH-2 | Draft |
| [BE-US-003](backend/BE-US-003.md) | Password Reset API | Authentication | P0 | AUTH-3 | Draft |
| [BE-US-004](backend/BE-US-004.md) | Email Verification API | Authentication | P1 | AUTH-4 | Draft |
| [BE-US-005](backend/BE-US-005.md) | User Profile Update and Delete API | Authentication | P1 | AUTH-5 | Draft |
| [BE-US-006](backend/BE-US-006.md) | Workspace Creation on Sign Up | Workspace | P0 | TEAM-1 | Draft |
| [BE-US-007](backend/BE-US-007.md) | Member Invitation API | Workspace | P0 | TEAM-2 | Draft |
| [BE-US-008](backend/BE-US-008.md) | Role Enforcement (Admin / Member) | Workspace | P0 | TEAM-3 | Draft |
| [BE-US-009](backend/BE-US-009.md) | Remove Member API | Workspace | P1 | TEAM-4 | Draft |
| [BE-US-010](backend/BE-US-010.md) | Create Project API | Projects | P0 | PROJ-1 | Draft |
| [BE-US-011](backend/BE-US-011.md) | List Projects API | Projects | P0 | PROJ-2 | Draft |
| [BE-US-012](backend/BE-US-012.md) | Update and Archive Project API | Projects | P0 | PROJ-3 | Draft |
| [BE-US-013](backend/BE-US-013.md) | Project Task Count and Status Aggregation | Projects | P1 | PROJ-4 | Draft |
| [BE-US-014](backend/BE-US-014.md) | Create Task API | Tasks | P0 | TASK-1 | Draft |
| [BE-US-015](backend/BE-US-015.md) | Quick-Add Task Support (Title Only) | Tasks | P0 | TASK-2 | Draft |
| [BE-US-016](backend/BE-US-016.md) | Task Status Field and Validation | Tasks | P0 | TASK-3 | Draft |
| [BE-US-017](backend/BE-US-017.md) | Task Assignee Field and Validation | Tasks | P0 | TASK-4 | Draft |
| [BE-US-018](backend/BE-US-018.md) | Task Due Date Field | Tasks | P0 | TASK-5 | Draft |
| [BE-US-019](backend/BE-US-019.md) | Update and Delete Task API | Tasks | P0 | TASK-6 | Draft |
| [BE-US-020](backend/BE-US-020.md) | Task Filter and Sort Query Parameters | Tasks | P1 | TASK-7 | Draft |
| [BE-US-021](backend/BE-US-021.md) | My Tasks API (Cross-Project) | Tasks | P1 | TASK-8 | Draft |
| [BE-US-022](backend/BE-US-022.md) | Create and List Comments API | Comments | P0 | COMM-1 | Draft |
| [BE-US-023](backend/BE-US-023.md) | Edit and Delete Comment API | Comments | P1 | COMM-2 | Draft |
| [BE-US-024](backend/BE-US-024.md) | Task Assigned Email Notification | Notifications | P0 | NOTI-1 | Draft |
| [BE-US-025](backend/BE-US-025.md) | Comment Added Email Notification | Notifications | P1 | NOTI-2 | Draft |
| [BE-US-026](backend/BE-US-026.md) | Notification Preference (Opt-Out) API | Notifications | P1 | NOTI-3 | Draft |
| [BE-US-027](backend/BE-US-027.md) | Free Tier Default on Workspace Creation | Billing | P0 | BILL-1 | Draft |
| [BE-US-028](backend/BE-US-028.md) | Upgrade and Payment Checkout API | Billing | P0 | BILL-2 | Draft |
| [BE-US-029](backend/BE-US-029.md) | Tier Limit Enforcement Service | Billing | P0 | BILL-3 | Draft |
| [BE-US-030](backend/BE-US-030.md) | Billing Self-Service API | Billing | P1 | BILL-4 | Draft |
| [BE-US-031](backend/BE-US-031.md) | Accept Workspace Invitation API | Workspace | P0 | TEAM-2 | Draft |
