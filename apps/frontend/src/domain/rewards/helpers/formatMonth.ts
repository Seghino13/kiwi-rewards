export function formatMonthLabel(isoDate: string): string {
  const d = new Date(isoDate);
  return d.toLocaleString("en-US", { month: "long", year: "numeric" });
}
