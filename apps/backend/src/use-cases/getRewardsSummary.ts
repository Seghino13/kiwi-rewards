import type { RewardsSummaryResponse } from "@kiwi/contracts";
import { db } from "../repositories/inMemoryDb";

export function getRewardsSummary(): RewardsSummaryResponse {
  return {
    balance: db.balance,
    currency: db.currency,
    movements: db.movements,
  };
}
