import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { PlanCompletedSheet } from '@/components/plan-completed-sheet';
import { useFinishedPlans } from '@/data/finished-plans';
import { usePlan } from '@/data/plan';
import { countDays } from '@/helpers/plan';

export default function PlanHistoryScreen() {
  // When a plan has just ended, its popup opens at once.
  const { justEnded } = useLocalSearchParams<{ justEnded?: string }>();
  const plans = useFinishedPlans();
  const { active } = usePlan();
  const [place, setPlace] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(!!justEnded);

  function openSheet(newPlace: number) {
    setPlace(newPlace);
    setSheetOpen(true);
  }

  function planAgain() {
    setSheetOpen(false);
    router.push('/create-plan/name');
  }

  return (
    <>
      <FormPage
        header="Plan history"
        title="Look how far you've come."
        subtitle="See your past transport plans."
        footer={null}>
        {plans.map(({ name, travelDays }, index) => (
          <IconCard
            key={plans.length - index}
            icon="check"
            title={name}
            note={`Completed · ${countDays(travelDays, 'travel day')}`}
            color="plain"
            onPress={() => openSheet(index)}
          />
        ))}
        {plans.length === 0 && (
          <InfoBox
            color="plain"
            title="No completed plans yet"
            text="A plan appears here after its last travel day."
          />
        )}
      </FormPage>

      {plans.length > 0 && (
        <PlanCompletedSheet
          visible={sheetOpen}
          plan={plans[place]}
          onPlanAgain={active ? undefined : planAgain}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </>
  );
}
