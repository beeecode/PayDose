import { createStore } from '@/data/store';

export type FinishedPlan = {
  name: string;
  // The days that received their fare.
  travelDays: number;
  // The money that went back to the available balance.
  leftover: number;
};

// Plans that have ended. The newest one is first.
const finishedPlans = createStore({ list: [] as FinishedPlan[] });

export const useFinishedPlans = () => finishedPlans.use().list;
export const resetFinishedPlans = finishedPlans.reset;

export function addFinishedPlan(plan: FinishedPlan) {
  finishedPlans.update({ list: [plan, ...finishedPlans.get().list] });
}
