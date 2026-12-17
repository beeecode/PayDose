import { router } from 'expo-router';

import { getPlan } from '@/data/plan';

// Opens the running plan. Before the first fare release, it is a simpler page.
export function openPlan() {
  router.push(getPlan().currentDay >= 0 ? '/plan/details' : '/plan/started');
}
