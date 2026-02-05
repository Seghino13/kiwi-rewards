export type WithdrawalMethod = {
  id: string;
  type: "bank_account";
  bankName: string;
  last4: string;
};