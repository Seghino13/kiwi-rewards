import type { Movement } from "../../domain/rewards/entities/Movement";
import { groupMovementsByMonth } from "../../domain/rewards/helpers/groupMovementsByMonth";

import "./MovementsList.css";

type Props = {
  movements: Movement[];
  currency: string;
};

export function MovementsList({ movements, currency }: Props) {
  const groups = groupMovementsByMonth(movements);

  return (
    <div className="movements-list">
      {groups.map((g) => (
        <section key={g.key} className="movements-list__month">
          <h3 className="movements-list__monthTitle">{g.label}</h3>
          <ul className="movements-list__items">
            {g.items.map((m: Movement) => {
              const isIncome = m.amount > 0;
              return (
                <li key={m.id} className="movements-list__item">
                  <div className="movements-list__icon" aria-hidden="true">
                    <span className="material-symbols-outlined">{m.icon}</span>
                  </div>
                  <div className="movements-list__meta">
                    <div className="movements-list__label">{m.label}</div>
                    <div className="movements-list__date">
                      {new Date(m.createdAt).toLocaleString("en-US", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  <div
                    className={
                      isIncome
                        ? "movements-list__amount movements-list__amount--income"
                        : "movements-list__amount movements-list__amount--debit"
                    }
                  >
                    {isIncome
                      ? `+${currency} ${m.amount.toFixed(2)}`
                      : `-${currency} ${Math.abs(m.amount).toFixed(2)}`}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
