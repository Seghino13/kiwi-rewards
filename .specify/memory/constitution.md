# Constitution — Kiwi Rewards Withdraw (Spec-Kit)
<!-- Example: Spec Constitution, TaskFlow Constitution, etc. -->

## Description
Build a small fullstack app that implements screens the Rewards → Withdraw flow from the provided Figma: https://www.figma.com/design/A2GHMXbAIUTtmW9b7kQH7V/Prueba-T%C3%A9cnica?node-id=0-1&p=f
Rewards Overview → Select Withdrawal Method → Withdraw → Success.

## Scope (In)
- Rewards Overview screen:
  - Display current available balance.
  - Display alist rewards movements gruped by month and ordered as UI needs.
- Withdrawal flow screen:
  - Select a withdrawal method (bank accounts).
  - Select confirm and submit a withdrawal.
  - Success screen with return to Rewards.
- Backend REST API to support the full flow end-to-end.
- Visible UX feedback:
  - Loading states, disabled states, and user-facing error messages.

## Non-Scope (Out)
- Real authentication/authorization (assume a single user).
- Real banking integrations, payouts, or webhook processing.
- Persistent database setup (PostgreSQL) for this challenge.
- Admin interfaces, analytics, notifications, or multi-tenant support.

## Key Assumptions
- Single user context (no auth).
- Backend exposes the source of truth via API for:
  - rewards summary (balance)
  - reward movements history
  - withdrawal methods (bank accounts)
- Reward movements are provided by the API with presentation metadata:
  - signed amount:
    - positive amounts represent rewards/credits
    - negative amounts represent withdrawals/debits
  - icon identifier (string) representing the movement type
- Balance starts from data stored in the backend and is updated after withdrawals.
- Withdrawals decrease available balance and create a new negative movement record.
- The bank accounts list is served by the backend API (stored in-memory at startup).
- The frontend fetches data from the API and stores cross-screen state in Redux Toolkit (thunks).

## Architecture Principles
- Prefer clarity over cleverness.
- Keep modules cohesive and boundaries explicit:
  - Frontend: UI, state, and API client separated.
  - Backend: routing/controllers separated from business logic (use-cases) and data access (repositories).
- Specs are the source of truth; implementation follows specs.

## Frontend State Management
- Use Redux Toolkit for cross-screen state that must remain consistent:
  - rewards summary (balance + movements)
  - withdrawal methods (accounts)
  - selected withdrawal method
  - withdrawal submit status (idle/loading/success/error)
- Keep ephemeral UI state local (e.g., input focus, transient UI toggles).
- Async server interactions handled via RTK thunks (or RTK Query if appropriate), with consistent error mapping.
- UI icons are resolved in the frontend using Material Icons, based on icon identifiers provided by the API.

## Backend Persistence
- Use in-memory repositories stored at startup for speed and focus.
- Define repository interfaces so swapping to PostgreSQL later is straightforward.

## API & Error Handling
- All input validation happens server-side.
- Use consistent error format:
  - `{ "error": { "code": "<code>", "message": "<human readable>" } }`
- Frontend maps server errors to user-facing messages (banner/toast) and supports retry.

## UX Rules
- Buttons must show disabled state when action is not allowed.
- Show loading indicators during:
  - initial fetch of rewards summary
  - loading withdrawal methods
  - submitting a withdrawal
- Errors must be visible and actionable (retry/close).
- Navigation follows the Figma flow precisely.

## Security Baseline
- Never commit secrets. Use `.env` locally and ensure it is gitignored.
- Enable CORS for local dev only (explicit origin).
- Validate and sanitize all request payloads.

## Testing Strategy (TDD Mindset)
- Backend:
  - Unit test for withdrawal use-case (happy + insufficient balance).
  - Integration test for the withdrawal endpoint (200 + 409).
- Frontend:
  - Component/UI test for withdrawal method selection enabling the CTA.
  - (Optional) test for error rendering on failed submit.
- Prioritize tests that validate the critical rules and flow.

## Code Quality
- TypeScript strict typing.
- Small, readable modules; avoid god-components/god-services.
- Meaningful naming and consistent formatting.

## Git & Commits
- Use Conventional Commits:
  - `chore:`, `docs:`, `feat:`, `fix:`, `test:`, `refactor:`
- Commit early and often; each commit should represent a coherent change.

## Deliverables
- Repo includes:
  - `memory/constitution.md` (this file)
  - `specs/` (product specs + API contracts)
  - `plan/` (architecture plan)
  - `tasks/` (implementation checklist)
  - `apps/frontend` and `apps/backend`
  - README with run instructions and decisions