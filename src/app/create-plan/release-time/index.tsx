import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { ChoiceCard } from '@/components/choice-card';
import { FieldLabel } from '@/components/field-label';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PickerField } from '@/components/picker-field';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import { formatTime } from '@/helpers/dates';
import { getReleaseName } from '@/helpers/plan';

export default function ReleaseTimeScreen() {
  const [time, setTime] = useState(getNewPlan().releaseTime);
  const [weekly, setWeekly] = useState(getNewPlan().weekly);

  function next() {
    updateNewPlan({ releaseTime: time, weekly });
    router.push('/create-plan/unused-fare');
  }

  return (
    <FormPage
      header="Create transport plan"
      step={5}
      steps={7}
      title="Choose when"
      subtitle="Get your fare in your wallet on the days you choose."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <View role="radiogroup" aria-label="Fare release" style={styles.choices}>
        <FieldLabel>Fare release</FieldLabel>
        <ChoiceCard
          title={getReleaseName(false)}
          text="One day's fare on each travel day. Your money is best protected."
          chosen={!weekly}
          onPress={() => setWeekly(false)}
        />
        <ChoiceCard
          title={getReleaseName(true)}
          text="The week's fare on its first travel day. Withdraw once and pay fewer POS charges."
          chosen={weekly}
          onPress={() => setWeekly(true)}
        />
      </View>
      <PickerField
        label="Fare release time"
        mode="time"
        value={time}
        text={`${formatTime(time)} · WAT`}
        onChange={setTime}
      />
      <InfoBox
        title="No need to claim your fare"
        text="Once available, withdraw it to your own verified bank account."
      />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  choices: {
    gap: 8,
  },
});
