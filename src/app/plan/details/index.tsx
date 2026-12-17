import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { PlanCard } from '@/components/plan-card';
import { usePlan } from '@/data/plan';
import { countDays } from '@/helpers/plan';

export default function PlanDetailsScreen() {
  const { name, travelDays } = usePlan();

  return (
    <FormPage
      header={name}
      headerAction={{ title: 'Top up', onPress: () => router.push('/plan/top-up') }}
      title="Your plan details"
      subtitle="Your saved fare for the rest of this plan."
      footer={null}>
      <PlanCard label="SAVED FARE" />
      <IconCard
        icon="calendar"
        title="Travel calendar"
        note={countDays(travelDays.length, 'travel day')}
        color="plain"
        onPress={() => router.push('/plan/calendar')}
      />
      <IconCard
        icon="lock"
        title="Saved fare rules"
        note="How your fare is protected"
        color="plain"
        onPress={() => router.push('/plan/rules')}
      />
    </FormPage>
  );
}
