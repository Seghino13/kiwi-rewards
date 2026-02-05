# Rewards & Withdraw — Product Overview

## Context
This project implements a test Rewards experience to Kiwi where a user can view their available balance and withdraw funds to a selected bank account.

The flow is based on a mobile-first design provided via Figma and focuses on clarity, feedback, and correctness rather than feature completeness.

## User Goal
As a user, I want to:
- See my current rewards balance and recent movements.
- Select a withdrawal method (bank account).
- Withdraw part or all of my available balance.
- Receive clear confirmation when the withdrawal is completed.

## System Responsibility
The system is responsible for:
- Exposing the source of truth for balance, movements, and withdrawal methods via API.
- Enforcing business rules such as balance validation.
- Providing clear success and error feedback to the user.

## Out of Scope
- Authentication and user management.
- Real payment processing or banking integrations.
- Persistent storage beyond in-memory data for this challenge.
