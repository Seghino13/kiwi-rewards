import "./SelectAccount.css";

type SelectAccountProps = {
  accountNumber?: string | number;
  onClick?: () => void;
  className?: string;
};

export const SelectAccount = ({
  accountNumber,
  onClick,
  className = "",
}: SelectAccountProps) => {
  return (
    <button
      type="button"
      className={`select-account ${className}`.trim()}
      onClick={onClick}
    >
      <span className="select-account__icon" aria-hidden="true">
        <span className="material-symbols-outlined select-account__icon-symbol">
          credit_card
        </span>
      </span>
      <span className="select-account__content">
        <span className="select-account__title">
          {accountNumber ? "Cuenta" : "Seleccionar"} {accountNumber}
        </span>
      </span>
      <span className="select-account__chevron" aria-hidden="true">
        <span className="material-symbols-outlined select-account__chevron-icon">
          chevron_right
        </span>
      </span>
    </button>
  );
};
