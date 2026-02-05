import type { Request, Response } from "express";
import { getRewardsSummary } from "../use-cases/getRewardsSummary";

export const rewardsController = (_req: Request, res: Response) => {
  res.json(getRewardsSummary());
};
