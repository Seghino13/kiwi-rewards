import type { RewardsSummaryDto } from "../../../infra/rewards-api/rewardsDtos";
import { mapMovement, type MovementModel } from "./movementMapper";

export type RewardsSummaryModel = {
  balance: number;
  currency: string;
  movements: MovementModel[];
};

export function mapRewardsSummary(
  dto: RewardsSummaryDto
): RewardsSummaryModel {
  return {
    balance: dto.balance,
    currency: dto.currency,
    movements: dto.movements.map(mapMovement),
  };
}
