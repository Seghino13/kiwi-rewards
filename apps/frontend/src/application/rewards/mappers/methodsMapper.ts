import type { WithdrawalMethod } from "../../../domain/rewards/entities/WithdrawalMethod";
import type { WithdrawalMethodDto } from "../../../infra/rewards-api/rewardsDtos";

export function mapWithdrawalMethod(dto: WithdrawalMethodDto): WithdrawalMethod {
  return {
    id: dto.id,
    type: dto.type,
    bankName: dto.bankName,
    last4: dto.last4,
  };
}