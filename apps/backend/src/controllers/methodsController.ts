import type { Request, Response } from "express";
import { getWithdrawalMethods } from "../use-cases/getWithdrawalMethods";

export const methodsController = (_req: Request, res: Response) => {
  res.json(getWithdrawalMethods());
};
