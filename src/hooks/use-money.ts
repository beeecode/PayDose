import { useSettings } from '@/data/settings';
import { toNaira } from '@/helpers/money';

// Gives a function that writes an amount, or dots when the user hides amounts.
export function useMoney() {
  const { hideAmounts } = useSettings();
  return (amount: number) => (hideAmounts ? '••••••' : toNaira(amount));
}
