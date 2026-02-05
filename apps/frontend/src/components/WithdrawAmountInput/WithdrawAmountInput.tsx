import React, { useEffect, useState } from "react";
import "./WithdrawAmountInput.css";

type WithdrawAmountInputProps = {
  value: number;
  currency: string;

  decimals?: number;
  onChange: (nextValue: number) => void;

  id?: string;
  name?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  ariaLabel?: string;
};

const sanitizeDecimalInput = (input: string) => {
  const cleaned = input.replace(/[^\d.,]/g, "").replace(/,/g, ".");
  const parts = cleaned.split(".");
  if (parts.length <= 1) return cleaned;
  return `${parts[0]}.${parts.slice(1).join("")}`;
};

const clampDecimals = (raw: string, decimals: number) => {
  if (!raw.includes(".")) return raw;
  const [intPart, decPart] = raw.split(".");
  return `${intPart}.${(decPart ?? "").slice(0, decimals)}`;
};

export const WithdrawAmountInput = ({
  value,
  currency,
  decimals = 2,
  onChange,
  id,
  name,
  disabled = false,
  autoFocus = false,
  ariaLabel = "Amount",
}: WithdrawAmountInputProps) => {
  const [displayValue, setDisplayValue] = useState<string>(value.toString());

  useEffect(() => {
    setDisplayValue(value.toString());
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const sanitized = clampDecimals(sanitizeDecimalInput(raw), decimals);
    setDisplayValue(sanitized);
    const numericValue = Number(sanitized);
    if (!Number.isNaN(numericValue)) {
      onChange(numericValue);
    }
  };

  return (
    <div className="withdraw-amount-input">
      <span className="withdraw-amount-input__currency" aria-hidden="true">
        {currency}
      </span>
      <input
        id={id}
        name={name}
        className="withdraw-amount-input__field"
        value={displayValue}
        onChange={handleChange}
        inputMode="decimal"
        disabled={disabled}
        autoFocus={autoFocus}
        aria-label={ariaLabel}
      />
    </div>
  );
};
