import "./BalanceContainer.css";

type BalanceContainerProps = {
  currency: string;
  balance: number;
  navigate: () => void;
};

export const BalanceContainer = ({
  currency,
  balance,
  navigate,
}: BalanceContainerProps) => {
  return (
    <div className="rewards-overview-page__balanceRow">
      <div className="rewards-overview-page__balanceLabel">Monto acumulado</div>
      <div className="rewards-overview-page__balanceValue">
        {currency} {balance.toFixed(2)}
      </div>
      <button
        className="rewards-overview-page__withdraw"
        onClick={() => navigate()}
      >
        Retirar
        <span className="material-symbols-outlined">arrow_forward</span>
      </button>
    </div>
  );
};
