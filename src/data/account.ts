import { createStore } from '@/data/store';

export type BankAccount = { bankName: string; number: string };
export type Gender = 'male' | 'female';

// The person using the app.
// Until someone signs up, it is a sample person who is ready to add money.
const account = createStore({
  firstName: 'Tobi',
  lastName: 'Adewale',
  phone: '8000001234',
  email: 'tobi@example.com',
  // Sets the profile picture. A sample value for the sample person.
  gender: 'male' as Gender,
  // Empty for the sample person.
  password: '',
  pin: '',
  nin: '00000001234',
  verified: true,
  depositReady: true,
  bankName: 'Example partner bank',
  accountNumber: '0000001234',
  // The user's own bank accounts, for withdrawals.
  bankAccounts: [{ bankName: 'Example Bank A', number: '0123451234' }] as BankAccount[],
  // Money in naira.
  available: 0,
  saved: 0,
});

export const getAccount = account.get;
export const useAccount = account.use;
export const updateAccount = account.update;
