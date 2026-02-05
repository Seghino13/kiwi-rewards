import { createSlice } from "@reduxjs/toolkit";
import { createWithdrawal } from "../../application/rewards/use-cases/createWithdrawal";
import { fetchRewardsSummary } from "../../application/rewards/use-cases/fetchRewardsSummary";
import type { RewardsSummary } from "../../domain/rewards/entities/RewardsSummary";

type RewardsState = {
  balance: number;
  currency: string;
  movements: RewardsSummary["movements"];
  loading: boolean;
  error: string | null;
};

const initialState: RewardsState = {
  balance: 0,
  currency: "$",
  movements: [],
  loading: false,
  error: null,
};

const rewardsSlice = createSlice({
  name: "rewards",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRewardsSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRewardsSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload.balance;
        state.currency = action.payload.currency;
        state.movements = action.payload.movements;
      })
      .addCase(fetchRewardsSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load rewards summary";
      })
      .addCase(createWithdrawal.fulfilled, (state, action) => {
        state.balance = action.payload.newBalance;
        state.movements = [action.payload.movement, ...state.movements];
      });
  },
});

export const rewardsReducer = rewardsSlice.reducer;
