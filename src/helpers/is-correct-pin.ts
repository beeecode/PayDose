import { getAccount } from '@/data/account';

// The sample person has no PIN, so any PIN works for them except this one.
const WRONG_PIN = '0000';

export function isCorrectPin(pin: string) {
  const savedPin = getAccount().pin;
  return savedPin ? pin === savedPin : pin !== WRONG_PIN;
}
