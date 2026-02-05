# Rewards & Withdraw — API Contracts

## Conventions

### Base URL
- `/api`

### Get Rewards Summary
## GET /api/rewards/summary
```json
{
  "balance": 15,
  "currency": "$",
  "movements": [
    {
      "id": "mov_001",
      "label": "Bono de referido",
      "amount": 15,
      "icon": "redeem",
      "createdAt": "2026-02-05T00:00:00.000Z"
    }
  ]
}

### Get Withdrawal Methods
## GET /api/withdrawal-methods
```json
{
  "methods": [
    {
      "id": "acc_001",
      "type": "bank_account",
      "bankName": "Bank of America",
      "last4": "1234"
    }
  ]
}

### Create Withdrawal
## POST /api/withdrawals
## Request
```json
{
  "methodId": "acc_001",
  "amount": 5
}

## Response
```json
{
  "withdrawalId": "wd_1700000000000",
  "newBalance": 10,
  "movement": {
    "id": "mov_002",
    "label": "Retiro a cuenta",
    "amount": -5,
    "icon": "payments",
    "createdAt": "2026-02-05T00:00:00.000Z"
  }
}


### Error format
```json
{
  "error": {
    "code": "string",
    "message": "string"
  }
}

### 400 — validation_error
```json
{
  "code": "validation_error",
  "message": "Invalid request body",
  "status": 400
}

### 404 — method_not_found
```json
{
  "code": "method_not_found",
  "message": "Withdrawal method not found",
  "status": 404
}

### 404 — method_not_found
{
  "code": "insufficient_balance",
  "message": "Insufficient balance",
  "status": 409
}

### 500 — unexpected_error
{
  "code": "unexpected_error",
  "message": "Something went wrong",
  "status": 500
}
