# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **fullstack demo application** implementing a Rewards & Withdrawals flow using **Spec-Kit** methodology. The project demonstrates contracts-first development with TypeScript, Zod schemas, and Test-Driven Development (TDD).

**Key Philosophy**: Specs are the source of truth; implementation follows specs. Contracts define the system language and live in `packages/contracts`.

## Architecture

This is a **monorepo** using npm workspaces with three main packages:

### 1. `packages/contracts` — Shared Contracts
- **Zod schemas** defining the entire system language
- Domain entities: `Movement`, `WithdrawalMethod`
- HTTP API contracts for all endpoints
- Standard error shape: `{ code, message, status }`
- Both frontend and backend import from `@kiwi/contracts`
- **No DTO duplication** — schemas are the single source of truth

### 2. `apps/backend` — Express REST API
Follows lightweight DDD-inspired layered architecture:

- **Domain** (`src/domain/`): Entities and business rules (framework-agnostic)
- **Use Cases** (`src/use-cases/`): Application logic orchestrating domain + repositories
- **Repositories** (`src/repositories/`): Data access interfaces + in-memory implementations (swap-friendly for PostgreSQL later)
- **Controllers** (`src/controllers/`): HTTP request/response mapping
- **Routes** (`src/routes/`): Express route definitions
- **Shared** (`src/shared/`): Cross-cutting concerns (errors, validation)

**Key Principle**: Request validation happens server-side using shared Zod schemas. Backend is the source of truth for balance, movements, and withdrawal methods.

### 3. `apps/frontend` — React + Vite
Mobile-first UI following the Figma design:

- **Pages** (`src/pages/`): Screen components for each flow step
- **Components** (`src/components/`): Reusable UI primitives
- **State** (`src/state/`): Redux Toolkit for cross-screen state management
  - `rewardsSlice`: balance + movements
  - `methodsSlice`: withdrawal methods + selection
  - `withdrawalSlice`: submit status
- **Infra** (`src/infra/`): HTTP client + typed API functions
- **Domain** (`src/domain/`): Frontend domain entities
- **Application** (`src/application/`): Mappers and Redux thunks (use-cases)

**State Management Rules**:
- Redux stores cross-screen state that must remain consistent
- Local component state for ephemeral UI concerns only
- Async operations via RTK thunks with consistent error handling

## Common Development Commands

### Running the Application

```bash
# Install dependencies (from root)
npm install

# Run both frontend and backend concurrently
npm run dev:all

# Run individually
npm run dev:frontend  # Vite dev server on port 5173
npm run dev:backend   # Express server on port 3000 with tsx watch
```

### Building

```bash
# Build both
npm run build:all

# Build individually
npm run build:backend   # TypeScript compilation to dist/
npm run build:frontend  # Vite production build
```

### Testing

```bash
# Run all tests (both workspaces)
npm run test:all

# Run workspace tests individually
npm run test:backend    # Vitest (unit + integration tests)
npm run test:frontend   # Vitest + React Testing Library
```

### Linting

```bash
# Lint frontend only (backend has no lint script)
npm run lint:frontend
```

### Preview Production Build

```bash
npm run preview:frontend  # Preview Vite production build
```

## Project Structure Conventions

### Backend (`apps/backend/src/`)

```
domain/          → Pure business entities (Movement, Rewards, WithdrawalMethod)
use-cases/       → Application orchestration (createWithdrawal, getRewardsSummary)
repositories/    → Data access interfaces + in-memory implementations
controllers/     → HTTP handlers (request/response mapping)
routes/          → Express route definitions
shared/          → Errors, validation helpers, CORS config
utils/           → General utilities
server.ts        → Application bootstrap
```

**Flow**: `route → controller → use-case → domain → repository`

### Frontend (`apps/frontend/src/`)

```
pages/           → Screen components (RewardsOverview, WithdrawConfirm, etc.)
components/      → Reusable UI components (Button, Card, Toast)
state/           → Redux store, slices, hooks
infra/           → HTTP client, API functions
domain/          → Frontend domain entities
application/     → DTO mappers, Redux thunks (application use-cases)
routes/          → React Router configuration
styles/          → Global CSS and PostCSS with nesting
assets/          → Static assets (images, icons)
main.tsx         → React app entry point
```

**Flow**: `UI → thunk (use-case) → API → mapper → Redux update`

### Contracts (`packages/contracts/src/`)

```
common.ts        → Shared types (Currency, Status, Error schemas)
entities.ts      → Domain entity schemas (Movement, WithdrawalMethod)
rewards.ts       → Rewards API contracts
withdrawals.ts   → Withdrawals API contracts
methods.ts       → Withdrawal methods API contracts
index.ts         → Package exports
```

## Spec-Kit Workflow

This project uses Spec-Kit skills for systematic feature development. Key commands available:

- `/speckit.specify` — Create/update feature specifications
- `/speckit.plan` — Generate implementation plans
- `/speckit.tasks` — Generate actionable task lists
- `/speckit.implement` — Execute implementation tasks
- `/speckit.analyze` — Cross-artifact consistency analysis
- `/speckit.clarify` — Identify underspecified areas with targeted questions

**Spec-Kit Artifacts** (stored in root):
- `.specify/memory/constitution.md` — Project constitution and principles
- `.specify/templates/` — Templates for specs, plans, checklists, tasks
- `specs/` — Product specifications
- `plan/` — Architecture plans
- `tasks/` — Implementation task lists

When adding features, follow Spec-Kit methodology: specify → plan → tasks → implement.

## Key Technical Decisions

### Contracts-First Development
- All API shapes defined as Zod schemas in `packages/contracts`
- Backend validates requests using schemas
- Frontend parses responses using the same schemas
- Ensures type safety and runtime validation across the stack

### Error Handling
- Standard error format: `{ code: string, message: string, status: number }`
- Status codes:
  - `400` → `validation_error`
  - `404` → `method_not_found`
  - `409` → `insufficient_balance`
  - `500` → `unexpected_error`
- Backend throws/returns standardized errors
- Frontend maps server errors to user-facing messages

### State Management (Frontend)
- Redux Toolkit for cross-screen state
- Local state for ephemeral UI (focus, transient toggles)
- Async via RTK thunks with loading/error states
- Material Icons resolved in frontend based on API icon identifiers

### Data Persistence (Backend)
- In-memory repositories for demo/development speed
- Repository interfaces enable swapping to PostgreSQL without changing domain/use-cases
- Data seeded at startup

## Testing Strategy

### Backend (TDD Mindset)
- **Unit tests**: Use-case business logic (e.g., withdrawal validates insufficient balance)
- **Integration tests**: HTTP endpoints using supertest (status codes, response shapes)
- Run with: `npm run test:backend`

### Frontend
- **Component tests**: UI interactions (button states, selection behavior)
- **Integration tests**: Redux thunks and state updates
- Run with: `npm run test:frontend`

Focus tests on critical business rules and user flows.

## Code Quality Standards

### TypeScript
- Strict mode enabled
- No implicit any
- Explicit return types for public functions

### Module Design
- Small, cohesive modules
- Clear separation of concerns (domain/application/infra)
- No "god components" or "god services"
- Meaningful naming (avoid abbreviations)

### Git Conventions
- Use **Conventional Commits**:
  - `feat:` — New features
  - `fix:` — Bug fixes
  - `refactor:` — Code restructuring
  - `test:` — Test additions/changes
  - `chore:` — Maintenance tasks
  - `docs:` — Documentation updates
- Commit early and often
- Each commit should be a coherent change

## Security Baseline

- Never commit secrets (use `.env`, ensure it's gitignored)
- CORS enabled for local dev only (explicit origins)
- Validate and sanitize all request payloads server-side
- No real authentication (single user context for demo)

## Design & UX Guidelines

- Mobile-first implementation following Figma specs
- Loading states for all async operations
- Disabled states for invalid actions
- Clear error messages with retry options
- Navigation follows Figma flow precisely

## Important Notes

- **Avoid over-engineering**: Keep solutions simple and focused on requirements
- **Don't create unnecessary files**: Prefer editing existing code
- **Backend is source of truth**: Frontend fetches and displays, doesn't compute balance
- **Icons**: API provides icon identifiers (strings), frontend maps to Material Icons
- **Movements**: Signed amounts (positive = rewards, negative = withdrawals)
- **Balance validation**: Enforced server-side, frontend provides feedback

## References

- Constitution: `.specify/memory/constitution.md`
- Specs: `specs/01-overview.md`, `specs/02-scenarios.md`
- Architecture: `plan/architecture.md`
- README: Root `README.md` for project overview
