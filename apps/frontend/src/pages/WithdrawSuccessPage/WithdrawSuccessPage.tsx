import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Check from "../../assets/check.svg";
import { routes } from "../../routes/routes";
import { useAppDispatch, useAppSelector } from "../../state/hooks";
import { clearSelectedMethod } from "../../state/methods/methodsSlice";
import { resetWithdrawal } from "../../state/withdrawal/withdrawalSlice";
import "./WithdrawSuccessPage.css";

export const WithdrawSuccessPage = () => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedMethodId, methods } = useAppSelector((s) => s.methods);
  const last4 = useMemo(() => {
    const selected = methods.find((m) => m.id === selectedMethodId);
    return selected?.last4 ?? "••••";
  }, [methods, selectedMethodId]);

  const handleBack = () => {
    dispatch(clearSelectedMethod());
    dispatch(resetWithdrawal());
    nav(routes.rewards);
  };

  return (
    <div className="withdraw-success-page">
      <div className="withdraw-success-page__content">
        <div className="withdraw-success-page__hero" aria-hidden="true">
          <div className="withdraw-success-page__hero-circle">
            <img src={Check} alt="Success" />
          </div>
        </div>
        <h1 className="withdraw-success-page__title">
          ¡Tu retiro fue exitoso!
        </h1>
        <p className="withdraw-success-page__subtitle">
          Procesamos tu solicitud y enviamos tu recompensa a tu cuenta bancaria
          terminada en{" "}
          <span className="withdraw-success-page__highlight">{last4}</span>.
        </p>
      </div>
      <button
        type="button"
        className="withdraw-success-page__cta"
        onClick={handleBack}
      >
        Regresar a Rewards
      </button>
    </div>
  );
};
