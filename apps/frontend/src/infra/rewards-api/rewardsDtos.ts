export type MovementDto = {
  id: string;
  label: string;
  amount: number;
  icon: string;
  createdAt: string;
};

export type CreateWithdrawalResponse = {
  withdrawalId: string;
  newBalance: number;
  movement: MovementDto;
};

export type RewardsSummaryDto = {
  balance: number;
  currency: string;
  movements: MovementDto[];
};

export type CreateWithdrawalRequest = {
  methodId: string;
  amount: number;
};

export type WithdrawalMethodDto = {
  id: string;
  type: "bank_account";
  bankName: string;
  last4: string;
};

export type WithdrawalMethodsDto = {
  methods: WithdrawalMethodDto[];
};
