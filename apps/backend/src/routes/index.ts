import { CreateWithdrawalRequestSchema } from "@kiwi/contracts";
import { Router } from "express";
import { methodsController } from "../controllers/methodsController";
import { rewardsController } from "../controllers/rewardsController";
import { withdrawalsController } from "../controllers/withdrawalsController";
import { validateBody } from "../shared/validate";

export const apiRouter = Router();

apiRouter.get("/rewards/summary", rewardsController);
apiRouter.get("/withdrawal-methods", methodsController);
apiRouter.post(
  "/withdrawals",
  validateBody(CreateWithdrawalRequestSchema),
  withdrawalsController,
);
