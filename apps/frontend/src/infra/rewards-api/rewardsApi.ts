import { httpJson } from "../http";
import type {
  CreateWithdrawalRequest,
  CreateWithdrawalResponse,
  RewardsSummaryDto,
  WithdrawalMethodsDto,
} from "./rewardsDtos";

export const rewardsApi = {
  getSummary: () => httpJson<RewardsSummaryDto>("/api/rewards/summary"),
  getMethods: () => httpJson<WithdrawalMethodsDto>("/api/withdrawal-methods"),
  createWithdrawal: (payload: CreateWithdrawalRequest) =>
    httpJson<CreateWithdrawalResponse>("/api/withdrawals", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
