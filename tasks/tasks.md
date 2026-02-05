# Tasks — Kiwi Rewards Withdraw

## 0. Repository & Tooling
- [ ] Ensure `.env` is gitignored and no secrets are committed.
- [ ] Setup lint/format scripts for frontend and backend.

## 1. Backend (Node + Express)
- [ ] Create backend app skeleton (Express server + base router `/api`).
- [ ] Implement consistent error middleware (error format from API contracts).
- [ ] Seed in-memory data:
  - [ ] balance
  - [ ] movements (signed amounts + icon identifiers)
  - [ ] withdrawal methods (bank accounts)

### Endpoints
- [ ] `GET /api/rewards/summary` (balance + movements)
- [ ] `GET /api/withdrawal-methods` (methods list)
- [ ] `POST /api/withdrawals`
  - [ ] validate payload (`methodId`, `amount`)
  - [ ] validate method exists (404)
  - [ ] validate amount <= balance (409)
  - [ ] update balance
  - [ ] append new negative movement with `icon: "payments"`

## 2. Backend Tests
- [ ] Unit test: createWithdrawal success updates balance and creates negative movement
- [ ] Unit test: insufficient balance returns `insufficient_balance`
- [ ] Integration test: POST /withdrawals success (201)
- [ ] Integration test: POST /withdrawals insufficient balance (409)

## 3. Frontend (React + TS)
- [ ] Create frontend app skeleton (router + basic layout).
- [ ] Setup Redux Toolkit store.
- [ ] Implement thunks:
  - [ ] `fetchRewardsSummary`
  - [ ] `fetchWithdrawalMethods`
  - [ ] `createWithdrawal`
- [ ] Implement pages:
  - [ ] Rewards Overview (balance + movements grouped by month)
  - [ ] Select Withdrawal Method (methods from API, button disabled until selected, selected highlight)
  - [ ] Withdraw Confirm (button disabled if no method or balance is 0; submit shows button loading)
  - [ ] Success (generic confirmation; no account number shown)

## 4. Frontend UX Rules
- [ ] Loading states for summary/methods fetch.
- [ ] Toast on withdraw submit failure using `error.message`.
- [ ] Amount color semantics:
  - [ ] positive = green
  - [ ] negative = dark/neutral
- [ ] Material Icons resolved from `movement.icon`.

## 5. Frontend Tests
- [ ] UI test: primary action disabled until method selected + selected item highlighted
- [ ] (Optional) UI test: toast appears on failed withdrawal submit

## 6. Documentation
- [ ] Update README:
  - [ ] how to run frontend/backend
  - [ ] decisions (in-memory, Redux thunks, error format, icons)
  - [ ] mapping to Spec-Kit artifacts (constitution/specs/plan/tasks)
