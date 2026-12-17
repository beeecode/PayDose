import { createStore } from '@/data/store';

// Demo only: what happens to the next deposit and the next withdrawal.
// Each choice is used once, then goes back to normal.
const demoChoices = createStore({
  deposit: 'arrives' as 'arrives' | 'late',
  withdrawal: 'succeeds' as 'succeeds' | 'slow' | 'fails',
});

export const getDemoChoices = demoChoices.get;
export const useDemoChoices = demoChoices.use;
export const updateDemoChoices = demoChoices.update;
export const resetDemoChoices = demoChoices.reset;
