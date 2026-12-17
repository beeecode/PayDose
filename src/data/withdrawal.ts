import type { BankAccount } from '@/data/account';
import { createStore } from '@/data/store';

// The withdrawal the user is making.
const withdrawal = createStore({
  // Money in naira.
  amount: 0,
  bankAccount: undefined as BankAccount | undefined,
});

export const getWithdrawal = withdrawal.get;
export const updateWithdrawal = withdrawal.update;
