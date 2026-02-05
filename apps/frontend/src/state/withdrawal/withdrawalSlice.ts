import { createSlice } from "@reduxjs/toolkit";
import { createWithdrawal } from "../../application/rewards/use-cases/createWithdrawal";

type WithdrawalState = {
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
};

const initialState: WithdrawalState = {
  status: "idle",
  error: null,
};

const withdrawalSlice = createSlice({
  name: "withdrawal",
  initialState,
  reducers: {
    resetWithdrawal(state) {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createWithdrawal.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(createWithdrawal.fulfilled, (state) => {
        state.status = "success";
        state.error = null;
      })
      .addCase(createWithdrawal.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message ?? "Withdrawal failed";
      });
  },
});

export const { resetWithdrawal } = withdrawalSlice.actions;
export const withdrawalReducer = withdrawalSlice.reducer;
