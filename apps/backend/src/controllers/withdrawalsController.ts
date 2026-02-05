import type { Request, Response } from "express";
import { createWithdrawal } from "../use-cases/createWithdrawal";

export const withdrawalsController = (req: Request, res: Response) => {
  const result = createWithdrawal(req.body);
  res.status(201).json(result);
};
