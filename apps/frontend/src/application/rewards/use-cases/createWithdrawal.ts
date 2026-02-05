import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Movement } from "../../../domain/rewards/entities/Movement";
import { rewardsApi } from "../../../infra/rewards-api/rewardsApi";
import { mapMovement } from "../mappers/movementMapper";

export type CreateWithdrawalInput = {
  methodId: string;
  amount: number;
};

export type CreateWithdrawalResult = {
  newBalance: number;
  movement: Movement;
};

export const createWithdrawal = createAsyncThunk<
  CreateWithdrawalResult,
  CreateWithdrawalInput
>("withdrawal/create", async (payload) => {
  const dto = await rewardsApi.createWithdrawal(payload);
  return {
    newBalance: dto.newBalance,
    movement: mapMovement(dto.movement),
  };
});