import { createAsyncThunk } from "@reduxjs/toolkit";
import type { WithdrawalMethod } from "../../../domain/rewards/entities/WithdrawalMethod";
import { rewardsApi } from "../../../infra/rewards-api/rewardsApi";
import { mapWithdrawalMethod } from "../mappers/methodsMapper";

export const fetchWithdrawalMethods = createAsyncThunk<WithdrawalMethod[]>(
  "methods/fetchAll",
  async () => {
    const dto = await rewardsApi.getMethods();
    return dto.methods.map(mapWithdrawalMethod);
  }
);