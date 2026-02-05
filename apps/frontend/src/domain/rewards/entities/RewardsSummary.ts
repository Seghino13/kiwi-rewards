import type { Movement } from "./Movement";

export type RewardsSummary = {
  balance: number;
  currency: string;
  movements: Movement[];
};