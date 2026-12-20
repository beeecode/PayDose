// The part of a total, from 0 to 100.
export function getPercent(part: number, total: number) {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

// PayDose charges 1.5% of each plan and top-up, rounded up to whole naira.
// Whole numbers first, so 30000 gives exactly 450.
export function getFee(amount: number) {
  return Math.ceil((amount * 15) / 1000);
}

// Turns 50000 into ₦50,000.
export function toNaira(amount: number) {
  return `₦${amount.toLocaleString('en-US')}`;
}
