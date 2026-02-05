import { z } from "zod";

/** Shared Enums */
export const CurrencySchema = z.enum(["USD", "$"]);
export type Currency = z.infer<typeof CurrencySchema>;

export const WalletTypeSchema = z.enum(["bank_account"]);
export type WalletType = z.infer<typeof WalletTypeSchema>;

export const BankNameSchema = z.enum(["Bank of America", "Chase"]);
export type BankName = z.infer<typeof BankNameSchema>;

export const StatusSchema = z.enum(["Retiro a cuenta", "Bono de referido"]);
export type Status = z.infer<typeof StatusSchema>;

export const IconsSchema = z.enum(["redeem", "payments"]);
export type Icons = z.infer<typeof IconsSchema>;

/** Standar Errors */
export const ApiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  status: z.number().int()
});
export type ApiError = z.infer<typeof ApiErrorSchema>;
