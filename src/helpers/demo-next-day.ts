import { getAccount, updateAccount } from '@/data/account';
import { setDemoDay } from '@/data/demo-day';
import { addFinishedPlan } from '@/data/finished-plans';
import { addNotification } from '@/data/notifications';
import { getPlan, resetPlan, updatePlan } from '@/data/plan';
import { getSettings } from '@/data/settings';
import { addTransaction } from '@/data/transactions';
import { formatDate, setTime } from '@/helpers/dates';
import { findNextDay } from '@/helpers/plan';

// Unused fare goes back at 11:59 PM. Only the time matters here.
const END_OF_DAY = new Date(2027, 0, 1, 23, 59);

// Demo only: pretends the next travel day has come.
// After the last one, it ends the plan. Returns what happened.
export function goToNextTravelDay() {
  const plan = getPlan();
  const { name, dailyFare, travelDays, skipped, payday, currentDay } = plan;
  const { returnUnused, todaysFare, releaseTime } = plan;
  const nextDay = findNextDay(plan);
  let { available, saved } = getAccount();

  // Yesterday's unused fare goes back, if the user chose that.
  if (returnUnused && todaysFare > 0) {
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
  const date = setTime(day, releaseTime);
  const transactionId = addTransaction({ kind: 'dailyFare', amount: dailyFare, date });
  if (getSettings().fareReminders) {
    addNotification({ kind: 'fareReady', amount: dailyFare, date, transactionId });
  }
  updateAccount({ available: available + dailyFare, saved: saved - dailyFare });
  updatePlan({ currentDay: nextDay, todaysFare: dailyFare });
  return `It is now ${formatDate(day)}. Today's fare is ready.`;
}
