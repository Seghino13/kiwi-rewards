import { z } from "zod";
import {
  BankNameSchema,
  IconsSchema,
  StatusSchema,
  WalletTypeSchema
} from "./common";

/** Movements */
export const MovementSchema = z.object({
  id: z.string(),
  label: StatusSchema,
  amount: z.number(),
  icon: IconsSchema,
  createdAt: z.string().datetime()
});
export type Movement = z.infer<typeof MovementSchema>;

/** WithdrawalMethods */
export const WithdrawalMethodSchema = z.object({
  id: z.string(),
  type: WalletTypeSchema,
  bankName: BankNameSchema,
  last4: z.string().regex(/^\d{4}$/)
});
export type WithdrawalMethod = z.infer<typeof WithdrawalMethodSchema>;
