import { z } from "zod";
import { CurrencySchema } from "./common";
import { MovementSchema } from "./entities";

export const RewardsSummaryResponseSchema = z.object({
  balance: z.number(),
  currency: CurrencySchema,
  movements: z.array(MovementSchema)
});
export type RewardsSummaryResponse = z.infer<
  typeof RewardsSummaryResponseSchema
>;
