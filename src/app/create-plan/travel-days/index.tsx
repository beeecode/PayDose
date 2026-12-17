import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { DayPicker } from '@/components/day-picker';
import { ErrorText } from '@/components/error-text';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import { week } from '@/helpers/dates';

// Puts the chosen days in words.
function describe(days: number[]) {
  const chosen = week.filter((day) => days.includes(day.number));
  const names = chosen.map((day) => day.name).join(', ');

  if (chosen.length === 0) return 'No days chosen';
  if (chosen.length === 7) return 'Every day';
  if (names === 'Monday, Tuesday, Wednesday, Thursday, Friday') return 'Monday to Friday';
  return names;
}

export default function TravelDaysScreen() {
  const [days, setDays] = useState(getNewPlan().days);
  const [showError, setShowError] = useState(false);
  const noDays = days.length === 0;

  function next() {
    if (noDays) {
      setShowError(true);
    } else {
      updateNewPlan({ days });
      router.push('/create-plan/dates');
    }
  }

  return (
    <FormPage
      header="Create transport plan"
      step={3}
      steps={7}
      title="Your travel days"
      subtitle="Choose your usual travel days."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <View>
        <DayPicker days={days} onChange={setDays} />
        {showError && noDays && <ErrorText>Choose at least one day.</ErrorText>}
      </View>
      <InfoBox
        title={describe(days)}
        text="All selected days count. Check holidays and days off before starting."
      />
    </FormPage>
  );
}
