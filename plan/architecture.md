# Architecture Plan — Kiwi Rewards Withdraw

## Goals
- Implement the Figma flow end-to-end with a small, maintainable fullstack architecture.
- Keep the backend as the source of truth for balance, movements, and withdrawal methods.
- Use Redux Toolkit (thunks) to keep cross-screen state consistent.
- Enforce business rules server-side and provide consistent error handling.
- Provide a minimal but meaningful test suite demonstrating a TDD mindset.

---

## High-Level Architecture

### Frontend (React + TypeScript)
- Renders the mobile flow screens.
- Uses a typed API client to call backend REST endpoints.
- Uses Redux Toolkit to store and share cross-screen state:
  - rewards summary (balance + movements)
  - withdrawal methods list
  - selected method
  - withdrawal submit status (idle/loading/success/error)

### Backend (Node.js + Express)
- Exposes REST endpoints defined in `specs/03-api-contracts.md`.
- Implements business rules in application-level use-cases.
- Uses in-memory repositories seeded at startup (swap-friendly via interfaces).

---

## Frontend Structure

Proposed folders (inside `apps/frontend/src`):

- `app/`
  - application bootstrap, router, redux store
- `pages/`
  - `RewardsOverviewPage`
  - `WithdrawalMethodPage`
  - `WithdrawConfirmPage`
  - `WithdrawSuccessPage`
- `components/`
  - reusable UI components (Button, Card, ListItem, Toast)
- `state/`
  - redux store setup
  - slices:
    - `rewardsSlice` (balance, movements, loading, error)
    - `methodsSlice` (methods, selectedMethodId, loading, error)
    - `withdrawalSlice` (submit status, error)
- `infra/`
  - `http.ts` (fetch wrapper + error handling)
  - `rewards-api/`
    - `rewardsApi.ts` (typed API functions)
    - `rewardsDtos.ts` (DTOs aligned with `specs/03-api-contracts.md`)
- `domain/`
  - `rewards/entities/`
    - `Movement`
    - `WithdrawalMethod`
    - `RewardsSummary`
- `application/`
  - `rewards/mappers/`
    - DTO → Domain mapping
  - `rewards/use-cases/`
    - Redux thunks acting as application use-cases

---

## Frontend State Rules
- API data is stored in Redux to avoid refetching and to keep screens consistent.
- Local state is used only for ephemeral UI concerns.
- Submit buttons:
  - disabled by default
  - enabled only when preconditions are met
  - show loading state during async actions
- Errors:
  - summary/methods fetch errors show inline feedback with retry
  - withdrawal submit errors show toast notifications using `error.message`

---

## Backend Structure

Proposed folders (inside `apps/backend/src`):

- `server.ts` (app bootstrap)
- `routes/`
  - `rewardsRoutes.ts`
  - `withdrawalMethodsRoutes.ts`
  - `withdrawalsRoutes.ts`
- `controllers/`
  - HTTP request/response mapping and status codes
- `application/`
  - use-cases:
    - `getRewardsSummary`
    - `getWithdrawalMethods`
    - `createWithdrawal`
- `domain/`
  - entities and business rules:
    - Movement (signed amount, icon, createdAt)
    - Balance
    - WithdrawalMethod (bank account)
- `repositories/`
  - interfaces:
    - `RewardsRepository`
    - `MethodsRepository`
    - `WithdrawalsRepository`
  - implementations:
    - `InMemoryRewardsRepository`
    - `InMemoryMethodsRepository`
- `shared/`
  - `errors/` (error codes and mapping)
  - `validation/` (payload validation helpers)
  - `http/` (error middleware, CORS config)

---

## Backend Behavior
- `GET /api/rewards/summary` returns balance and movements.
- `GET /api/withdrawal-methods` returns seeded withdrawal methods.
- `POST /api/withdrawals` validates:
  - method exists
  - amount > 0
  - amount ≤ current balance
  - on success:
    - updates balance
    - appends a negative movement with `icon: "payments"`

---

## Error Handling
- Controllers throw or return standardized errors serialized as:
  `{ "error": { "code": "...", "message": "..." } }`
- Status codes:
  - `400` → `validation_error`
  - `404` → `method_not_found`
  - `409` → `insufficient_balance`
  - `500` → `unexpected_error`

---

## Testing Strategy

### Backend
- Unit tests for `createWithdrawal` use-case:
  - success updates balance and creates a negative movement
  - insufficient balance returns `insufficient_balance`
- Integration tests using supertest:
  - `POST /api/withdrawals` success (`201`)
  - `POST /api/withdrawals` insufficient balance (`409`)

### Frontend
- UI tests (React Testing Library):
  - withdrawal button disabled until a method is selected
  - selected method shows visual selected state (border/shadow)
- Optional:
  - toast appears when withdrawal submit fails

---

## Mapping Specs to Implementation
- `specs/02-scenarios.md` drives page behavior and UI state rules.
- `specs/03-api-contracts.md` drives backend routes and frontend API DTOs.
- Backend flow:
  - contract → route/controller → use-case (application) → domain → repository (infra)
- Frontend flow:
  - scenario → UI → use-case (thunk) → infra API → mapper → redux update

---

## DDD Light Boundaries (Backend)

The backend follows a lightweight layered/DDD-inspired structure:

- **Domain** (`apps/backend/src/domain/**`)
  - Entities and business rules (pure, framework-agnostic).
  - No Express, no HTTP concerns.

- **use-cases** (`apps/backend/src/use-cases/**`)
  - Use-cases orchestrating domain logic (e.g., createWithdrawal).
  - Validates business invariants and coordinates repositories.

- **Infrastructure** (`apps/backend/src/repositories/**`, `apps/backend/src/shared/**`)
  - In-memory repository implementations and cross-cutting concerns (errors, validation).
  - Can be swapped later for DB implementations without changing domain/use-cases.

- **Interface / Delivery** (`apps/backend/src/routes/**`, `apps/backend/src/controllers/**`)
  - Express routes/controllers mapping HTTP ↔ use-cases.
  - Handles status codes and error serialization.


### Mapping Rule (DTO → Domain → UI)
- Backend responses are DTOs (JSON + ISO strings).
- Application layer maps DTOs into Domain entities.
- Redux state stores serializable Domain entities (timestamps as ISO strings).
- UI derives visuals (month grouping, amount color, selected states) via selectors/components.

---

## Non-Goals / Guardrails
- Avoid over-engineering (no microservices, no complex DI containers).
- Avoid introducing a database for this challenge (in-memory only).
- Keep the flow faithful to Figma, focusing on UX feedback and correctness.
