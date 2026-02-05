import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchRewardsSummary } from "../../application/rewards/use-cases/fetchRewardsSummary";
import { BalanceContainer } from "../../components/balance/BalanceContainer";
import { MovementsList } from "../../components/rewards/MovementsList";
import { routes } from "../../routes/routes";
import { useAppDispatch, useAppSelector } from "../../state/hooks";
import "./RewardsOverviewPage.css";

export const RewardsOverviewPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { balance, currency, movements, loading } = useAppSelector(
    (state) => state.rewards,
  );
  useEffect(() => {
    dispatch(fetchRewardsSummary());
  }, [dispatch]);

  return (
    <div className="rewards-overview-page">
      <h1 className="rewards-overview-page__title">Rewards</h1>
      {loading ? (
        <p className="rewards-overview-page__status">Cargando...</p>
      ) : null}
      <BalanceContainer
        currency={currency}
        balance={balance}
        navigate={() => {
          void navigate(routes.confirm);
        }}
      />
      <MovementsList movements={movements} currency={currency} />
    </div>
  );
};
