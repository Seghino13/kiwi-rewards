import { RewardsSummary } from "../domain/Rewards";
import { db } from "../repositories/inMemoryDb";

export function getRewardsSummary(): RewardsSummary {
  return {
    balance: db.balance,
    currency: db.currency,
    movements: db.movements,
  };
}
