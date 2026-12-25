import { getAccount, updateAccount } from '@/data/account';
import { setDemoDay } from '@/data/demo-day';
import { addFinishedPlan } from '@/data/finished-plans';
import { addNotification } from '@/data/notifications';
import { getPlan, resetPlan, updatePlan } from '@/data/plan';
import { getSettings } from '@/data/settings';
import { addTransaction } from '@/data/transactions';
import { formatDate, setTime } from '@/helpers/dates';
import { findNextTravelDay, getRelease } from '@/helpers/plan';

// Unused fare goes back at 11:59 PM. Only the time matters here.
const END_OF_DAY = new Date(2027, 0, 1, 23, 59);

// Demo only: pretends the next travel day has come.
// After the last one, it ends the plan. Returns what happened.
export function goToNextTravelDay() {
  const plan = getPlan();
  const { name, weekly, travelDays, skipped, payday, currentDay, lastReleasedDay } = plan;
  const { returnUnused, todaysFare, releaseTime } = plan;
  const nextDay = findNextTravelDay(plan);
  // A new release comes when the released days are used up.
  const isNewRelease = nextDay === -1 || nextDay > lastReleasedDay;
  let { available, saved } = getAccount();

  // The unused fare of the last release goes back, if the user chose that.
  if (returnUnused && todaysFare > 0 && isNewRelease) {
    available -= todaysFare;
    saved += todaysFare;
    const date = setTime(travelDays[currentDay], END_OF_DAY);
    addTransaction({ kind: 'unusedFare', amount: todaysFare, date });
  }

  // After the last travel day, the leftover money becomes available.
  if (nextDay === -1) {
    setDemoDay(payday);
    if (saved > 0) addTransaction({ kind: 'leftover', amount: saved });
    addFinishedPlan({ name, travelDays: travelDays.length - skipped.length, leftover: saved });
    addNotification({ kind: 'planEnded', amount: saved });
    updateAccount({ available: available + saved, saved: 0 });
    resetPlan();
    return 'Your plan has ended.';
  }

  const day = travelDays[nextDay];
  setDemoDay(day);

  // With weekly release, the other days of the week only move the date.
  if (!isNewRelease) {
    updatePlan({ currentDay: nextDay });
    return `It is now ${formatDate(day)}. This week's fare is already in your wallet.`;
  }

  const { lastDay, amount } = getRelease(plan, nextDay);
  const date = setTime(day, releaseTime);
  const kind = weekly ? 'weeklyFare' : 'dailyFare';
  const transactionId = addTransaction({ kind, amount, date });
  if (getSettings().fareReminders) {
    const notification = weekly ? 'weeklyFareReady' : 'fareReady';
    addNotification({ kind: notification, amount, date, transactionId });
  }
  updateAccount({ available: available + amount, saved: saved - amount });
  updatePlan({ currentDay: nextDay, lastReleasedDay: lastDay, todaysFare: amount });
  return `It is now ${formatDate(day)}. ${weekly ? "This week's" : "Today's"} fare is ready.`;
}
