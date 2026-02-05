# Kiwi Rewards — Spec-Kit Fullstack Demo

This project implements a **fullstack flow (Frontend + Backend)** applying **Spec-Kit** as the main methodology, on top of an existing functional codebase.  
The focus is on **contracts-first**, code quality, TDD, and real alignment between frontend and backend.

---

## 🎯 Challenge Objective

Application of **Spec-Kit** in a real application:

- Frontend and Backend aligned through shared contracts
- Schemas as the single source of truth
- Consistent validations in FE and BE
- Standardized error handling
- TDD focused on business rules
- Clear, simple, and scalable architecture

The app replicates a **Rewards + Withdrawals** flow, keeping the original implementation and **progressively adapting it to Spec-Kit**, without unnecessary rewrites.

---

## 🧱 Key Principles

- **Contracts-first**: contracts live in `packages/contracts`
- **Backend** validates requests using shared schemas
- **Frontend** parses responses using the same schemas
- **No DTO duplication**
- **Standardized error shape**: `{ code, message, status }`

---

## 📦 Contracts (`packages/contracts`)

Contains the **Zod schemas** that define the system language:

- Shared enums (Currency, Status, Icons, etc.)
- Domain entities:
  - `Movement`
  - `WithdrawalMethod`
- HTTP contracts:
  - `GET /api/rewards/summary`
  - `GET /api/withdrawal-methods`
  - `POST /api/withdrawals`
- Standard error shape:

```ts
{
  code: string;
  message: string;
  status: number;
}


---

##  Installation

```bash
npm install```

---

##Run all

```bash
npm dev:all```

