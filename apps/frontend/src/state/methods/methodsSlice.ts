import { createSlice } from "@reduxjs/toolkit";
import { fetchWithdrawalMethods } from "../../application/rewards/use-cases/fetchWithdrawalMethods";
import type { WithdrawalMethod } from "../../domain/rewards/entities/WithdrawalMethod";

type MethodsState = {
  methods: WithdrawalMethod[];
  selectedMethodId: string | null;
  loading: boolean;
  error: string | null;
};

const initialState: MethodsState = {
  methods: [],
  selectedMethodId: null,
  loading: false,
  error: null,
};

const methodsSlice = createSlice({
  name: "methods",
  initialState,
  reducers: {
    selectMethod(state, action: { payload: string }) {
      state.selectedMethodId = action.payload;
    },
    clearSelectedMethod(state) {
      state.selectedMethodId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWithdrawalMethods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWithdrawalMethods.fulfilled, (state, action) => {
        state.loading = false;
        state.methods = action.payload;
      })
      .addCase(fetchWithdrawalMethods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load withdrawal methods";
      });
  },
});

export const { selectMethod, clearSelectedMethod } = methodsSlice.actions;
export const methodsReducer = methodsSlice.reducer;
