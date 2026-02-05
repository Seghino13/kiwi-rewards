import { z } from "zod";
import { WithdrawalMethodSchema } from "./entities";

export const GetWithdrawalMethodsResponseSchema = z.object({
  methods: z.array(WithdrawalMethodSchema)
});
export type GetWithdrawalMethodsResponse = z.infer<
  typeof GetWithdrawalMethodsResponseSchema
>;
