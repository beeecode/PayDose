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
  // True: the week's fare comes on its first travel day. False: one day's fare each travel day.
  weekly: false,
  returnUnused: false,
  // The place in travelDays of the travel day it is now. -1 means the plan has not started yet.
  currentDay: -1,
  // The place in travelDays of the last day whose fare is in the wallet. -1 means none yet.
  // With daily release it is the same as currentDay.
  lastReleasedDay: -1,
  // The places in travelDays of the days the user chose to skip.
  skipped: [] as number[],
  // The part of the latest fare release that is still in the wallet. A day's or a week's fare.
  todaysFare: 0,
});

export const getPlan = plan.get;
export const usePlan = plan.use;
export const updatePlan = plan.update;
export const resetPlan = plan.reset;
