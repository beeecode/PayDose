import { createStore } from '@/data/store';

// The transport plan that is running now. There is only one at a time.
const plan = createStore({
  active: false,
  name: '',
  dailyFare: 0,
  // The usual travel days. Monday is 1 and Sunday is 0.
  days: [] as number[],
  // Every travel day of the plan.
  travelDays: [] as Date[],
  payday: new Date(),
  releaseTime: new Date(),
  returnUnused: false,
  // The place in travelDays of the latest day that received its fare. -1 means none yet.
  currentDay: -1,
  // The places in travelDays of the days the user chose to skip.
  skipped: [] as number[],
  // The part of today's fare that is still in the wallet.
  todaysFare: 0,
});

export const getPlan = plan.get;
export const usePlan = plan.use;
export const updatePlan = plan.update;
export const resetPlan = plan.reset;
