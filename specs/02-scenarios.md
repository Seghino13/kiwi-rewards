# Rewards & Withdraw — Scenarios

## S1 — View Rewards Overview

**Given**
- The user opens the Rewards screen.

**When**
- The app requests the rewards summary (balance + movements) from the API.

**Then**
- The current available balance is displayed.
- Reward movements are displayed grouped by month (most recent month first).
- Within each month group, movements are ordered by date (most recent first).
- Each movement displays:
  - label/description
  - icon resolved from the icon identifier provided by the API
  - signed amount with color semantics:
    - positive amounts are displayed in green (credit)
    - negative amounts are displayed in dark/neutral (debit)
- The fetched balance and movements are stored in global app state (Redux) to keep the flow consistent across screens.
- While loading, a skeleton or loading indicator is shown.
- If the request fails, an error message is shown with a retry option.

---

## S2 — Start Withdrawal Flow

**Given**
- The user is on the Rewards Overview screen.

**When**
- The user taps the "Withdraw" call-to-action.

**Then**
- The app navigates to the "Select Withdrawal Method" screen.
- The primary action button is disabled by default.
- The app requests available withdrawal methods from the API.
- While loading withdrawal methods:
  - a loading indicator (or skeleton) is shown
  - the primary action button remains disabled
- Withdrawal methods are stored in global app state (Redux) for cross-screen consistency.

---

## S3 — Select Withdrawal Method

**Given**
- The list of withdrawal methods is displayed.

**When**
- The user clicks/taps a bank account item.

**Then**
- The clicked/tapped item becomes the selected method and receives a clear selected state:
  - border or shadow highlight (as per design)
- (Optional accessibility) The selected item should be focusable and reflect selection via ARIA where applicable.

**And Then**
- The primary action button becomes enabled once a method is selected.

**And When**
- The user taps the primary action button ("Continue" / "Withdraw").

**Then**
- The app navigates to the withdrawal confirmation screen.

---

## S4 — Submit Withdrawal

**Preconditions**
- A withdrawal method (bank account) must be selected to proceed.
- If available balance is zero, withdrawal cannot be submitted.

**Given**
- The user is on the withdrawal confirmation screen.

**Then**
- The "Withdraw funds" button is disabled if:
  - no withdrawal method is selected, or
  - available balance is zero.

**When**
- The user taps the "Withdraw funds" button (enabled state).

**Then**
- The app sends a withdrawal request to the API.
- The button shows a loading state and becomes disabled during the request.

**And Then (Success)**
- The app navigates to the Success screen.
- The API returns updated balance and a newly created negative movement.
- The frontend updates Redux state so the Rewards Overview reflects the new balance and movement.

**And Then (Failure)**
- A toast notification is shown with a user-friendly error message.
- The button returns to enabled state (allowing retry).


---

## S5 — Withdrawal Success

**Given**
- The withdrawal was completed successfully.

**Then**
- A success confirmation message is displayed.
- The screen does NOT display the bank account number or sensitive account details.
- The message focuses on confirming the action completion rather than destination details.
- A clear call-to-action allows the user to return to the Rewards Overview screen.

