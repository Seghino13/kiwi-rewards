import { z } from "zod";
import { MovementSchema } from "./entities";

export const CreateWithdrawalRequestSchema = z.object({
  methodId: z.string().min(1),
  amount: z.number().positive()
});

export type CreateWithdrawalRequest = z.infer<
  typeof CreateWithdrawalRequestSchema
>;

export const CreateWithdrawalResponseSchema = z.object({
  withdrawalId: z.string(),
  newBalance: z.number(),
  movement: MovementSchema
});

export type CreateWithdrawalResponse = z.infer<
  typeof CreateWithdrawalResponseSchema
>;
