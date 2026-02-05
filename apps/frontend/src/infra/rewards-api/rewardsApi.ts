import { httpJson } from "../http";
import type {
  CreateWithdrawalRequest,
  CreateWithdrawalResponse,
  RewardsSummaryDto,
  WithdrawalMethodsDto,
} from "./rewardsDtos";
import {
  CreateWithdrawalRequestSchema,
  CreateWithdrawalResponseSchema,
  GetWithdrawalMethodsResponseSchema,
  RewardsSummaryResponseSchema,
} from "./rewardsDtos";

export const rewardsApi = {
  getSummary: async (): Promise<RewardsSummaryDto> => {
    const data = await httpJson<unknown>("/api/rewards/summary");
    return RewardsSummaryResponseSchema.parse(data);
  },

  getMethods: async (): Promise<WithdrawalMethodsDto> => {
    const data = await httpJson<unknown>("/api/withdrawal-methods");
    return GetWithdrawalMethodsResponseSchema.parse(data);
  },

  createWithdrawal: async (
    payload: CreateWithdrawalRequest,
  ): Promise<CreateWithdrawalResponse> => {
    const safePayload = CreateWithdrawalRequestSchema.parse(payload);
    const data = await httpJson<unknown>("/api/withdrawals", {
      method: "POST",
      body: JSON.stringify(safePayload),
    });
    return CreateWithdrawalResponseSchema.parse(data);
  },
};
