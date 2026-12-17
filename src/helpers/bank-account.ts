// Shows only the last digits: •••• 1234
export function hideNumber(number: string) {
  return `•••• ${number.slice(-4)}`;
}
