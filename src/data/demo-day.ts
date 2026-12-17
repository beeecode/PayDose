import { createStore } from '@/data/store';
import { setTime } from '@/helpers/dates';

// Demo only: the day the app pretends it is. Empty means the real day.
const demoDay = createStore({ day: undefined as Date | undefined });

export const setDemoDay = (day: Date) => demoDay.update({ day });
export const resetDemoDay = demoDay.reset;

// The day and the time now.
export function getNow() {
  const { day } = demoDay.get();
  return day ? setTime(day, new Date()) : new Date();
}
