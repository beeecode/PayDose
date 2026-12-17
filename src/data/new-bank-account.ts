import type { BankAccount } from '@/data/account';
import { createStore } from '@/data/store';

// The bank account the user is adding.
const newBankAccount = createStore<BankAccount>({ bankName: '', number: '' });

export const getNewBankAccount = newBankAccount.get;
export const updateNewBankAccount = newBankAccount.update;
