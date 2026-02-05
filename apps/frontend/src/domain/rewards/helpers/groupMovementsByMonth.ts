import type { Movement } from "../entities/Movement";
import { formatMonthLabel } from "./formatMonth";

export type MovementsMonthGroup = {
  key: string;
  label: string;
  items: Movement[];
};

function monthKey(isoDate: string): string {
  const d = new Date(isoDate);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

export function groupMovementsByMonth(
  movements: Movement[],
): MovementsMonthGroup[] {
  const map = new Map<string, Movement[]>();
  for (const m of movements) {
    const k = monthKey(m.createdAt);
    const arr = map.get(k) ?? [];
    arr.push(m);
    map.set(k, arr);
  }
  const groups: MovementsMonthGroup[] = [];
  for (const [k, items] of map.entries()) {
    groups.push({
      key: k,
      label: formatMonthLabel(items[0]?.createdAt ?? new Date().toISOString()),
      items,
    });
  }
  groups.sort((a: MovementsMonthGroup, b: MovementsMonthGroup) =>
    a.key < b.key ? 1 : -1,
  );
  return groups;
}
