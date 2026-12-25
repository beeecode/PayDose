import type { BankAccount } from '@/data/account';
import { getNow } from '@/data/demo-day';
import { createStore } from '@/data/store';

export type TransactionKind =
  | 'deposit'
  | 'withdrawal'
  | 'fareSaved'
  | 'topUp'
  | 'fee'
  | 'dailyFare'
  | 'weeklyFare'
  | 'unusedFare'
  | 'leftover';

export type WithdrawalStatus = 'sending' | 'pending' | 'sent' | 'failed' | 'returned';

export type Transaction = {
  id: string;
  kind: TransactionKind;
  // Money in naira.
  amount: number;
  date: Date;
  // Only for withdrawals.
  status?: WithdrawalStatus;
  bankAccount?: BankAccount;
};

// Every money movement. The newest one is first.
const transactions = createStore({ list: [] as Transaction[], lastNumber: 100 });

export const getTransactions = () => transactions.get().list;
export const useTransactions = () => transactions.use().list;
export const resetTransactions = transactions.reset;

// The date is now, unless another one is given. Returns the new ID.
export function addTransaction(details: Omit<Transaction, 'id' | 'date'> & { date?: Date }) {
  const { list, lastNumber } = transactions.get();
  const number = lastNumber + 1;
  const id = `PD-DEMO-${number}`;
  transactions.update({ list: [{ date: getNow(), ...details, id }, ...list], lastNumber: number });
  return id;
}

export function changeStatus(id: string, status: WithdrawalStatus) {
  const list = getTransactions().map((item) => (item.id === id ? { ...item, status } : item));
  transactions.update({ list });
}
