import { getNow } from '@/data/demo-day';
import type { getNewPlan } from '@/data/new-plan';
import type { getPlan } from '@/data/plan';
import { addDays, formatDayAndMonth, formatTime, getTravelDays, startOfDay } from '@/helpers/dates';
import { getFee } from '@/helpers/money';

type NewPlan = ReturnType<typeof getNewPlan>;
type Plan = ReturnType<typeof getPlan>;

// Works out how much money a new plan needs. The fee comes on top of the saved fare.
export function getPlanTotals({ morningFare, eveningFare, start, payday, days }: NewPlan) {
  const dailyFare = morningFare + eveningFare;
  const travelDays = start && payday ? getTravelDays(start, payday, days) : [];
  const total = dailyFare * travelDays.length;
  const fee = getFee(total);
  return { dailyFare, travelDays, total, fee, toPay: total + fee };
}

export type DayStatus = 'past' | 'ready' | 'saved' | 'skipped';

// Says what is happening with one travel day of the running plan.
export function getDayStatus({ currentDay, skipped }: Plan, day: number): DayStatus {
  if (skipped.includes(day)) return 'skipped';
  if (day === currentDay) return 'ready';
  return day < currentDay ? 'past' : 'saved';
}

// Counts the days of the running plan: past, ready, saved and skipped.
export function getPlanDays(plan: Plan) {
  const days = { past: 0, ready: 0, saved: 0, skipped: 0 };
  plan.travelDays.forEach((_, day) => days[getDayStatus(plan, day)]++);
  return days;
}

// Finds the next day that will receive its fare. -1 means there are no more.
export function findNextDay(plan: Plan) {
  return plan.travelDays.findIndex((_, day) => getDayStatus(plan, day) === 'saved');
}

// Finds the new travel days for a top-up. They start on the old payday.
export function getTopUp({ days, payday, dailyFare }: Plan, count: number) {
  const newDays: Date[] = [];
  let date = payday;

  while (newDays.length < count && days.length > 0) {
    if (days.includes(date.getDay())) newDays.push(date);
    date = addDays(date, 1);
  }
  // The new payday is the day after the last new day.
  const total = dailyFare * count;
  const fee = getFee(total);
  return { newDays, newPayday: date, total, fee, toPay: total + fee };
}

// Tomorrow · 6:00 AM, or 1 January · 6:00 AM
export function getNextRelease(plan: Plan) {
  const { travelDays, currentDay, releaseTime } = plan;
  const nextDay = findNextDay(plan);
  if (nextDay === -1) return 'No more fare releases in this plan';

  const today = currentDay >= 0 ? travelDays[currentDay] : startOfDay(getNow());
  const next = travelDays[nextDay];
  const isTomorrow = next.getTime() === addDays(today, 1).getTime();
  return `${isTomorrow ? 'Tomorrow' : formatDayAndMonth(next)} · ${formatTime(releaseTime)}`;
}

export function getUnusedFareText(returnUnused: boolean) {
  return returnUnused
    ? 'Unused fare goes back to your saved fare at 11:59 PM.'
    : 'Unused fare stays in your wallet.';
}

// 1 day, or 24 days
export function countDays(count: number, name = 'day') {
  return `${count} ${name}${count === 1 ? '' : 's'}`;
}
