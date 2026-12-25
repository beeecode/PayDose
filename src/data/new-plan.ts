import { createStore } from '@/data/store';

// The transport plan the user is creating.
const newPlan = createStore({
  name: '',
  // Money in naira.
  morningFare: 0,
  eveningFare: 0,
  // Monday is 1 and Sunday is 0.
  days: [1, 2, 3, 4, 5],
  start: undefined as Date | undefined,
  payday: undefined as Date | undefined,
  // Only the time matters here, not the date.
  releaseTime: new Date(2027, 0, 1, 6, 0),
  // True: the week's fare comes on its first travel day. False: one day's fare each travel day.
  weekly: false,
  // True: unused fare goes back to the saved fare. False: it stays in the wallet.
  returnUnused: false,
  // True when the user left to add money before starting the plan.
  waitingForMoney: false,
});

export const getNewPlan = newPlan.get;
export const useNewPlan = newPlan.use;
export const updateNewPlan = newPlan.update;
export const resetNewPlan = newPlan.reset;
