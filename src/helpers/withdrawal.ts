import { router } from 'expo-router';

import { getTransactions, type Transaction, useTransactions } from '@/data/transactions';
import { openOnly } from '@/helpers/open-only';

function findLatest(transactions: Transaction[]) {
  return transactions.find(({ kind }) => kind === 'withdrawal');
}

export function useLatestWithdrawal() {
  return findLatest(useTransactions());
}

// True until the money is sent, or is back in the wallet.
function isWithdrawalRunning() {
  const status = findLatest(getTransactions())?.status;
  return status === 'sending' || status === 'pending' || status === 'failed';
}

// Opens Withdraw money. If a withdrawal is still running, it opens that one.
export function openWithdraw() {
  router.push(isWithdrawalRunning() ? '/withdraw/pending' : '/withdraw');
}

// Opens the receipt on top of Wallet, so going back shows the new balance.
export function openReceipt(id: string) {
  openOnly('/wallet');
  router.push({ pathname: '/withdraw/receipt', params: { id } });
}
