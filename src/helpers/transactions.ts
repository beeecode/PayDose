import { router } from 'expo-router';

import type { ChipColor } from '@/components/chip';
import type { IconCardIcon } from '@/components/icon-card';
import type { Transaction, TransactionKind } from '@/data/transactions';
import { formatMonth, formatShortDate } from '@/helpers/dates';
import { getReceiptStatus } from '@/helpers/receipt-status';

type TransactionInfo = {
  title: string;
  icon: IconCardIcon;
  // The tab in Activity. Moves are between the user's own balances.
  tab: 'in' | 'out' | 'moves';
};

const info: Record<TransactionKind, TransactionInfo> = {
  deposit: { title: 'Wallet deposit', icon: 'plus', tab: 'in' },
  withdrawal: { title: 'Fare withdrawal', icon: 'send', tab: 'out' },
  fareSaved: { title: 'Transport fare saved', icon: 'lock', tab: 'moves' },
  topUp: { title: 'Plan top-up', icon: 'lock', tab: 'moves' },
  fee: { title: 'PayDose fee', icon: 'wallet', tab: 'out' },
  dailyFare: { title: 'Daily fare released', icon: 'calendar', tab: 'moves' },
  weeklyFare: { title: 'Weekly fare released', icon: 'calendar', tab: 'moves' },
  unusedFare: { title: 'Unused fare returned', icon: 'lock', tab: 'moves' },
  leftover: { title: 'Leftover fare moved', icon: 'wallet', tab: 'moves' },
};

export const getTransactionInfo = (kind: TransactionKind) => info[kind];

// 11 Jan · Successful
export function getTransactionNote({ kind, date, status }: Transaction) {
  let result = 'Between balances';
  if (kind === 'deposit') result = 'Confirmed';
  if (kind === 'fee') result = 'Paid';
  if (status) result = getReceiptStatus(status).title;
  return `${formatShortDate(date)} · ${result}`;
}

// The sign before the amount. A returned withdrawal did not change the balance.
export function getTransactionSign({ kind, status }: Transaction) {
  if (kind === 'deposit') return '+';
  if (kind === 'fee') return '−';
  return kind === 'withdrawal' && status !== 'returned' ? '−' : '';
}

// The months that have transactions, like January 2027.
export function getMonths(transactions: Transaction[]) {
  return [...new Set(transactions.map(({ date }) => formatMonth(date)))];
}

// Keeps the transactions of one month. An empty month keeps all of them.
export function inMonth(transactions: Transaction[], month: string) {
  return transactions.filter(({ date }) => month === '' || formatMonth(date) === month);
}

export function addAmounts(transactions: Transaction[]) {
  return transactions.reduce((total, { amount }) => total + amount, 0);
}

// Looks in the name, date, status, reference and amount.
export function matchesSearch(transaction: Transaction, text: string) {
  const { id, kind, amount } = transaction;
  const words = `${info[kind].title} ${getTransactionNote(transaction)} ${id}`.toLowerCase();
  // Turns ₦2,000 into 2000.
  const number = text.replace(/[₦,\s]/g, '');
  const sameAmount = number !== '' && String(amount).startsWith(number);
  return sameAmount || words.includes(text.trim().toLowerCase());
}

type Details = {
  title: string;
  message: string;
  status: { title: string; color: ChipColor };
  type: string;
  from?: string;
  to: string;
};

const wallet = 'Available balance';
const savedFare = 'Saved fare';

// The words on the details page. Withdrawals have their own receipt.
const details: Record<Exclude<TransactionKind, 'withdrawal'>, Details> = {
  deposit: {
    title: 'Money received.',
    message: 'Bank deposit confirmed in this demo.',
    status: { title: 'Received', color: 'green' },
    type: 'Bank deposit',
    to: wallet,
  },
  fareSaved: {
    title: 'Fare protected.',
    message: 'Money moved from your wallet into saved fare.',
    status: { title: 'Reserved', color: 'blue' },
    type: 'Plan started',
    from: wallet,
    to: savedFare,
  },
  topUp: {
    title: 'Fare added.',
    message: 'Money moved from your wallet into saved fare.',
    status: { title: 'Reserved', color: 'blue' },
    type: 'Plan top-up',
    from: wallet,
    to: savedFare,
  },
  fee: {
    title: 'Fee paid.',
    message: '1.5% of your plan, shown before you agreed.',
    status: { title: 'Paid', color: 'blue' },
    type: 'PayDose fee (1.5%)',
    from: wallet,
    to: 'PayDose',
  },
  dailyFare: {
    title: 'Your fare is ready.',
    message: 'Saved fare moved into your wallet. No bank transfer.',
    status: { title: 'Released', color: 'green' },
    type: 'Daily fare release',
    from: savedFare,
    to: wallet,
  },
  weeklyFare: {
    title: "Your week's fare is ready.",
    message: 'Saved fare for the rest of the week moved into your wallet. No bank transfer.',
    status: { title: 'Released', color: 'green' },
    type: 'Weekly fare release',
    from: savedFare,
    to: wallet,
  },
  unusedFare: {
    title: 'Unused fare returned.',
    message: 'You did not use this fare, so it moved back into saved fare.',
    status: { title: 'Returned', color: 'blue' },
    type: 'Unused fare',
    from: wallet,
    to: savedFare,
  },
  leftover: {
    title: 'Leftover fare moved.',
    message: 'Your plan ended, so the saved fare moved into your wallet.',
    status: { title: 'Moved', color: 'green' },
    type: 'End of plan',
    from: savedFare,
    to: wallet,
  },
};

export const getTransactionDetails = (kind: keyof typeof details) => details[kind];

export function openTransaction({ id, kind }: Transaction) {
  const pathname = kind === 'withdrawal' ? '/withdraw/receipt' : '/transaction';
  router.push({ pathname, params: { id } });
}
