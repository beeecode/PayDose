import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ChoiceCard } from '@/components/choice-card';
import { FieldLabel } from '@/components/field-label';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { updateDemoChoices, useDemoChoices } from '@/data/demo-choices';
import { getPlan, usePlan } from '@/data/plan';
import { goToNextTravelDay } from '@/helpers/demo-next-day';
import { findNextTravelDay } from '@/helpers/plan';

function getDemoNote(weekly: boolean) {
  return weekly ? "Releases the week's fare on its first travel day" : "Releases that day's fare";
}

// Demo only: the user never sees this page. Hold the greeting on Home to open it.
export default function DemoMenuScreen() {
  const plan = usePlan();
  const { deposit, withdrawal } = useDemoChoices();
  const [message, setMessage] = useState('');
  const isLastDay = findNextTravelDay(plan) === -1;

  function goToNextDay() {
    const result = goToNextTravelDay();

    if (getPlan().active) {
      setMessage(result);
    } else {
      router.replace({ pathname: '/plan/completed', params: { justEnded: 'yes' } });
    }
  }

  return (
    <FormPage
      header="Demo menu"
      title="Try what can happen."
      subtitle="Only for testing. A problem happens once, then everything works again."
      footer={null}>
      <View style={styles.group}>
        <FieldLabel>Travel days</FieldLabel>
        {plan.active ? (
          <IconCard
            icon="calendar"
            title={isLastDay ? 'End the plan' : 'Go to the next travel day'}
            note={isLastDay ? 'There are no travel days left' : getDemoNote(plan.weekly)}
            color="plain"
            onPress={goToNextDay}
          />
        ) : (
          <InfoBox
            color="plain"
            title="No active plan"
            text="Start a transport plan to move through its travel days."
          />
        )}
        {message !== '' && <InfoBox title="Done" text={message} />}
      </View>

      <View style={styles.group}>
        <FieldLabel>Next deposit</FieldLabel>
        <ChoiceCard
          title="Arrives"
          text="The money arrives after 5 seconds."
          chosen={deposit === 'arrives'}
          onPress={() => updateDemoChoices({ deposit: 'arrives' })}
        />
        <ChoiceCard
          title="Is delayed"
          text="After 5 seconds, the deposit is late."
          chosen={deposit === 'late'}
          onPress={() => updateDemoChoices({ deposit: 'late' })}
        />
      </View>

      <View style={styles.group}>
        <FieldLabel>Next withdrawal</FieldLabel>
        <ChoiceCard
          title="Succeeds"
          text="The bank confirms it after 3 seconds."
          chosen={withdrawal === 'succeeds'}
          onPress={() => updateDemoChoices({ withdrawal: 'succeeds' })}
        />
        <ChoiceCard
          title="Is slow"
          text="It stays pending for 5 seconds, then succeeds."
          chosen={withdrawal === 'slow'}
          onPress={() => updateDemoChoices({ withdrawal: 'slow' })}
        />
        <ChoiceCard
          title="Fails"
          text="It stays pending, fails, then the money comes back."
          chosen={withdrawal === 'fails'}
          onPress={() => updateDemoChoices({ withdrawal: 'fails' })}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 8,
  },
});
