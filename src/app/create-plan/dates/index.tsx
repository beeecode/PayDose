import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PickerField } from '@/components/picker-field';
import { getNow } from '@/data/demo-day';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import {
  addDays,
  addMonths,
  formatDate,
  formatPlanDates,
  getTravelDays,
} from '@/helpers/dates';
import { countDays } from '@/helpers/plan';

const LONGEST_PLAN = 3; // months

export default function DatesScreen() {
  const [start, setStart] = useState(getNewPlan().start);
  const [payday, setPayday] = useState(getNewPlan().payday);
  const [showErrors, setShowErrors] = useState(false);

  const tomorrow = addDays(getNow(), 1);
  const planStart = start ?? tomorrow;
  const bothChosen = start && payday;
  const travelDays = bothChosen ? getTravelDays(start, payday, getNewPlan().days).length : 0;

  const startError = start ? '' : 'Choose a start date.';
  let paydayError = '';
  if (!payday) {
    paydayError = 'Choose your next payday.';
  } else if (start && travelDays === 0) {
    paydayError = 'There are no travel days before this payday.';
  }

  function changeStart(date: Date) {
    setStart(date);

    // The payday may no longer fit the new start date.
    if (payday && (payday <= date || payday > addMonths(date, LONGEST_PLAN))) {
      setPayday(undefined);
    }
  }

  function next() {
    if (startError || paydayError) {
      setShowErrors(true);
    } else {
      updateNewPlan({ start, payday });
      router.push('/create-plan/release-time');
    }
  }

  return (
    <FormPage
      header="Create transport plan"
      step={4}
      steps={7}
      title="Choose your dates."
      subtitle="Choose a start date and payday. Your plan ends the day before payday."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <PickerField
        label="Start date"
        mode="date"
        value={start}
        text={start ? formatDate(start) : 'Choose a date'}
        earliest={tomorrow}
        onChange={changeStart}
        error={showErrors ? startError : ''}
      />
      <PickerField
        label="Next payday"
        mode="date"
        value={payday}
        text={payday ? formatDate(payday) : 'Choose a date'}
        earliest={addDays(planStart, 1)}
        latest={addMonths(planStart, LONGEST_PLAN)}
        onChange={setPayday}
        error={showErrors ? paydayError : ''}
      />
      {bothChosen && (
        <InfoBox
          title={countDays(travelDays, 'travel day')}
          text={`${formatPlanDates(start, payday)}. Check holidays and days off.`}
        />
      )}
    </FormPage>
  );
}
