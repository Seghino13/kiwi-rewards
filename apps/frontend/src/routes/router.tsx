import { createBrowserRouter } from "react-router-dom";
import { RewardsOverviewPage } from "../pages/RewardsOverviewPage/RewardsOverviewPage";
import { WithdrawalMethodPage } from "../pages/WithdrawalMethodPage/WithdrawalMethodPage";
import { WithdrawConfirmPage } from "../pages/WithdrawConfirmPage/WithdrawConfirmPage";
import { WithdrawSuccessPage } from "../pages/WithdrawSuccessPage/WithdrawSuccessPage";
import { routes } from "./routes";

export const router = createBrowserRouter([
  { path: routes.rewards, element: <RewardsOverviewPage /> },
  { path: routes.methods, element: <WithdrawalMethodPage /> },
  { path: routes.confirm, element: <WithdrawConfirmPage /> },
  { path: routes.success, element: <WithdrawSuccessPage /> },
]);
