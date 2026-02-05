import { Icons } from "../../domain/Movement";
import {
  BankName,
  Currency,
  Status,
  WalletType,
} from "../../domain/WithdrawalMethod";
import { random4Digits } from "../../utils/last-4";
import { db } from "../inMemoryDb";

const nowIso = () => new Date().toISOString();

/**
 * Reset inMemoryDb tests.
 */
export function resetDb() {
  db.balance = 15;
  db.currency = Currency.CO;

  db.movements.length = 0;
  db.movements.push({
    id: "mov_001",
    label: Status.REWARD_RECEIVED,
    amount: 15.0,
    icon: Icons.REDEEM,
    createdAt: nowIso(),
  });

  db.methods.length = 0;
  db.methods.push(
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
  );
}
