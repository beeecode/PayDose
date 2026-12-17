// The part of a total, from 0 to 100.
export function getPercent(part: number, total: number) {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

// Turns 50000 into ₦50,000.
export function toNaira(amount: number) {
  return `₦${amount.toLocaleString('en-US')}`;
}
