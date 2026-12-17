import { router } from 'expo-router';
import { useState } from 'react';

import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { SkipDaySheet } from '@/components/skip-day-sheet';
import { TravelDayGrid } from '@/components/travel-day-grid';
import { usePlan } from '@/data/plan';
import { formatShortDate } from '@/helpers/dates';
import { countDays, getPlanDays } from '@/helpers/plan';

export default function TravelCalendarScreen() {
  const plan = usePlan();
  const [chosenDay, setChosenDay] = useState<number>();
  const total = countDays(plan.travelDays.length, 'travel day');
  const { saved } = getPlanDays(plan);

  return (
    <>
      <FormPage
        header="Travel calendar"
        headerAction={{ title: 'Done', onPress: () => router.back() }}
        title="Your travel days"
        subtitle={`Your ${total}, in order.${saved > 0 ? ' Tap a saved day to skip it.' : ''}`}
        footer={null}>
        <TravelDayGrid onChoose={setChosenDay} />
        <InfoBox
          title="Next payday"
          text={`${formatShortDate(plan.payday)} · ${countDays(saved, 'travel day')} covered`}
        />
      </FormPage>

      {chosenDay !== undefined && (
        <SkipDaySheet day={chosenDay} onClose={() => setChosenDay(undefined)} />
      )}
    </>
  );
}
