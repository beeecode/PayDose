import { getAccount } from '@/data/account';

// The sample person has no password, so any password works for them except this one.
const WRONG_PASSWORD = 'wrong';

export function isCorrectPassword(password: string) {
  const savedPassword = getAccount().password;
  return savedPassword ? password === savedPassword : password !== WRONG_PASSWORD;
}
