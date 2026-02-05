import { Status } from "./WithdrawalMethod";

export type Movement = {
  id: string;
  label: Status;
  amount: number;
  icon: Icons;
  createdAt: string;
};

export enum Icons {
  REDEEM = "redeem",
  PAYMENTS = "payments"
}