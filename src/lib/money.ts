// Prices are stored as whole naira (integers) to avoid floating-point rounding.
const formatter = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

export function formatNaira(amount: number): string {
  return `₦${formatter.format(Math.round(amount))}`;
}
