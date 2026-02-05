export type Movement = {
  id: string;
  label: string;
  amount: number;
  icon: string;
  createdAt: string;
};

export const isCredit = (m: Movement) => m.amount > 0;
export const isDebit = (m: Movement) => m.amount < 0;
