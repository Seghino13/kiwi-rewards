import { Movement } from "./Movement";
import { Currency } from "./WithdrawalMethod";

export interface RewardsSummary  {
  balance: number;
  currency: Currency;
  movements: Movement[];
}