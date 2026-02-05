import type { CreateWithdrawalRequest } from "@kiwi/contracts";
import { Icons } from "../domain/Movement";
import { Status } from "../domain/WithdrawalMethod";
import { db } from "../repositories/inMemoryDb";
import { ApiError } from "../shared/errors";

const nowIso = () => new Date().toISOString();

export function createWithdrawal(input: CreateWithdrawalRequest) {
  const { methodId, amount } = input;

  const methodExists = db.methods.some((m) => m.id === methodId);
  if (!methodExists) {
    throw new ApiError({
      code: "method_not_found",
      message: "Withdrawal method not found",
      status: 404,
    });
  }

  if (amount > db.balance) {
    throw new ApiError({
      code: "insufficient_balance",
      message: "Insufficient balance",
      status: 409,
    });
  }

  db.balance = Number((db.balance - amount).toFixed(2));

  const movement = {
    id: `mov_${String(db.movements.length + 1).padStart(3, "0")}`,
    label: Status.WITHDRAWAL,
    amount: -amount,
    icon: Icons.PAYMENTS,
    createdAt: nowIso(),
  };

  db.movements.unshift(movement);

  return {
    withdrawalId: `wd_${Date.now()}`,
    newBalance: db.balance,
    movement,
  };
}
