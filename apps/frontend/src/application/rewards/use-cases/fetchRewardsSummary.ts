import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RewardsSummary } from "../../../domain/rewards/entities/RewardsSummary";
import { rewardsApi } from "../../../infra/rewards-api/rewardsApi";
import { mapRewardsSummary } from "../mappers/rewardsMapper";

export const fetchRewardsSummary = createAsyncThunk<RewardsSummary>(
  "rewards/fetchSummary",
  async () => {
    const dto = await rewardsApi.getSummary();
    return mapRewardsSummary(dto);
  }
);
