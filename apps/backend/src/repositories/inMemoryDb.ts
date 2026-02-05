import { Icons, type Movement } from "../domain/Movement";
import { BankName, Currency, Status, WalletType, type WithdrawalMethod } from "../domain/WithdrawalMethod";
import { random4Digits } from "../utils/last-4";

type Db = {
  balance: number;
  currency: Currency;
  movements: Movement[];
  methods: WithdrawalMethod[];
};

const nowIso = () => new Date().toISOString();

export const db: Db = {
  balance: 15,
  currency: Currency.CO,
  movements: [
    {
      id: "mov_001",
      label: Status.REWARD_RECEIVED,
      amount: 15.0,
      icon: Icons.REDEEM,
      createdAt: nowIso(),
    },
  ],
  methods: [
    {
      id: "acc_001",
      type: WalletType.BANK_ACCOUNT,
      bankName: BankName.BANK_OF_AMERICA,
      last4: random4Digits().toString(),
    },
    {
      id: "acc_002",
      type: WalletType.BANK_ACCOUNT,
      bankName: BankName.CHASE,
      last4: random4Digits().toString(),
    },
  ],
};
