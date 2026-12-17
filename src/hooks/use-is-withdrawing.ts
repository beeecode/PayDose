import { useNavigation } from 'expo-router';

// True when the user came from Withdraw money, and false when they came from Profile.
export function useIsWithdrawing() {
  const openPages = useNavigation().getState()?.routes ?? [];
  return openPages.some(({ name }) => name === 'withdraw/index');
}
