import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createWithdrawal } from "../../application/rewards/use-cases/createWithdrawal";
import { Toast } from "../../components/Toast";
import { routes } from "../../routes/routes";
import { useAppDispatch, useAppSelector } from "../../state/hooks";
import { resetWithdrawal } from "../../state/withdrawal/withdrawalSlice";

import { SelectAccount } from "../../components/SelectAccount/SelectAccount";
import { WithdrawAmountInput } from "../../components/WithdrawAmountInput/WithdrawAmountInput";
import "./WithdrawConfirmPage.css";

export const WithdrawConfirmPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { balance, currency } = useAppSelector((s) => s.rewards);
  const { selectedMethodId, methods } = useAppSelector((s) => s.methods);
  const { status, error } = useAppSelector((s) => s.withdrawal);
  const [amountStr, setAmountStr] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const amount = useMemo(() => Number(amountStr), [amountStr]);
  const amountValid = Number.isFinite(amount) && amount > 0;
  const hasMethod = Boolean(selectedMethodId);
  const hasBalance = amountValid && amount <= balance;
  const canSubmit =
    hasMethod && amountValid && hasBalance && status !== "loading";
  const accountNumberSlected = methods.find((m) => m.id === selectedMethodId);
  useEffect(() => {
    setAmountStr("");
    dispatch(resetWithdrawal());
  }, [dispatch]);
  useEffect(() => {
    if (status === "success") {
      navigate(routes.success);
    }
  }, [status, navigate]);
  useEffect(() => {
    if (status === "error" && error) {
      setToast(error);
    }
    setAmountStr(balance.toFixed(2));
  }, [status, error]);

  return (
    <div className="withdraw-confirm-page">
      <div className="withdraw-confirm-page__content">
        <button
          className="back-icon"
          onClick={() => {
            void navigate(routes.rewards);
          }}
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <h1 className="withdraw-confirm-page__title">
          Elige tu método de retiro
        </h1>
        <p className="withdraw-confirm-page__balance">Monto total a retirar</p>
        <WithdrawAmountInput
          value={balance}
          currency={currency}
          onChange={(next) => setAmountStr(next.toFixed(2))}
        />
        {amountStr && !amountValid && (
          <p className="withdraw-confirm-page__error">Balance inválido.</p>
        )}
        {amountValid && !hasBalance && (
          <p className="withdraw-confirm-page__error">Fondos insuficientes.</p>
        )}
        <p className="withdraw-confirm-page__balance">
          Selecciona tu método de retiro
        </p>
        <SelectAccount
          accountNumber={accountNumberSlected?.bankName}
          onClick={() => {
            void navigate(routes.methods);
          }}
        />
      </div>
      <button
        className="withdraw-confirm-page__submit"
        disabled={!canSubmit}
        onClick={() => {
          if (!selectedMethodId) return;
          if (status === "loading") return;
          dispatch(createWithdrawal({ methodId: selectedMethodId, amount }));
        }}
      >
        {status === "loading" ? (
          <span className="withdraw-confirm-page__spinner" aria-hidden="true" />
        ) : (
          "Retirar fondos"
        )}
      </button>

      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}
    </div>
  );
};
