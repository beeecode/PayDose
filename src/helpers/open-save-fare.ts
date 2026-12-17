import { router } from 'expo-router';

import { getAccount } from '@/data/account';
import { getNewPlan } from '@/data/new-plan';
import { getPlanTotals } from '@/helpers/plan';

// Opens Save fare. If the balance is too low, it opens Not enough money.
export function openSaveFare() {
  const { total } = getPlanTotals(getNewPlan());
  const enough = getAccount().available >= total;
  router.push(enough ? '/create-plan/save-fare' : '/create-plan/not-enough-money');
}
