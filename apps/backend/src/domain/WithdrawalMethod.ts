export type WithdrawalMethod = {
  id: string;
  type: WalletType;
  bankName: BankName;
  last4: string;
};

export enum Currency {
  USD = "USD",
  CO = "$"
}

export enum WalletType {
  BANK_ACCOUNT = "bank_account"
}

export enum BankName {
  BANK_OF_AMERICA = "Bank of America",
  CHASE = "Chase"
}

export enum Status {
  WITHDRAWAL = "Retiro a cuenta",
  REWARD_RECEIVED = "Bono de referido"
}