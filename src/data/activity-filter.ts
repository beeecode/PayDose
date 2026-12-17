import { createStore } from '@/data/store';

export type ActivityTab = 'all' | 'in' | 'out' | 'moves';

// What the user chose to see in Activity.
const activityFilter = createStore({
  tab: 'all' as ActivityTab,
  // For example, January 2027. Empty means every month.
  month: '',
});

export const useActivityFilter = activityFilter.use;
export const updateActivityFilter = activityFilter.update;
export const resetActivityFilter = activityFilter.reset;
