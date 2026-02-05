import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchWithdrawalMethods } from "../../application/rewards/use-cases/fetchWithdrawalMethods";
import { routes } from "../../routes/routes";
import { useAppDispatch, useAppSelector } from "../../state/hooks";
import { selectMethod } from "../../state/methods/methodsSlice";

import "./WithdrawalMethodPage.css";

export const WithdrawalMethodPage = () => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const { methods, selectedMethodId, loading, error } = useAppSelector(
    (s) => s.methods,
  );
  useEffect(() => {
    dispatch(fetchWithdrawalMethods());
  }, [dispatch]);
  const canContinue = Boolean(selectedMethodId) && !loading;
  return (
    <div className="withdrawal-method-page">
      <div className="withdrawal-method-page__content">
        <button
          className="back-icon"
          onClick={() => {
            void nav(routes.confirm);
          }}
          type="button"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </button>

        <h1 className="withdrawal-method-page__title">
          Elige tu método de retiro
        </h1>

        {loading ? (
          <p className="withdrawal-method-page__status">Cargando...</p>
        ) : null}

        {error ? (
          <p className="withdrawal-method-page__error">{error}</p>
        ) : null}

        <ul className="withdrawal-method-page__list">
          {methods.map((m) => {
            const selected = m.id === selectedMethodId;

            return (
              <li key={m.id} className="withdrawal-method-page__item">
                <button
                  type="button"
                  className={
                    selected
                      ? "withdrawal-method-page__method withdrawal-method-page__method--selected"
                      : "withdrawal-method-page__method"
                  }
                  aria-selected={selected}
                  aria-pressed={selected}
                  onClick={(e) => {
                    dispatch(selectMethod(m.id));
                    (e.currentTarget as HTMLButtonElement).focus();
                  }}
                >
                  <span
                    className="withdrawal-method-page__method-icon"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined">
                      account_balance
                    </span>
                  </span>

                  <span className="withdrawal-method-page__method-text">
                    <span className="withdrawal-method-page__method-title">
                      Cuenta{" "}
                      <span className="withdrawal-method-page__method-number">
                        {m.bankName}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        className="withdrawal-method-page__continue"
        disabled={!canContinue}
        onClick={() => nav(routes.confirm)}
        type="button"
      >
        Continuar
      </button>
    </div>
  );
};
