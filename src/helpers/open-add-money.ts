import { router } from 'expo-router';

import { getAccount } from '@/data/account';

// Opens Add money. If the deposit account is not ready, it opens the setup screen.
export function openAddMoney() {
  router.push(getAccount().depositReady ? '/add-money' : '/identity/deposit-account');
}
