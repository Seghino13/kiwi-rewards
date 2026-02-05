import type { MovementDto } from "../../../infra/rewards-api/rewardsDtos";

export type MovementModel = {
  id: string;
  label: string;
  amount: number;
  icon: string;
  createdAt: string;
};

export function mapMovement(dto: MovementDto): MovementModel {
  return {
    id: dto.id,
    label: dto.label,
    amount: dto.amount,
    icon: dto.icon,
    createdAt: dto.createdAt,
  };
}
