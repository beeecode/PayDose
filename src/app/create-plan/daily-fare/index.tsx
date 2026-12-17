import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { AmountField } from '@/components/amount-field';
import { BalanceCard } from '@/components/balance-card';
import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import { toNaira } from '@/helpers/money';
import { colors } from '@/theme/colors';

// Catches typing mistakes, like an extra zero.
const HIGHEST_FARE = 100000;

function getTooHighError(fare: number) {
  return fare > HIGHEST_FARE ? `Enter ${toNaira(HIGHEST_FARE)} or less.` : '';
}

export default function DailyFareScreen() {
  const [morning, setMorning] = useState(getNewPlan().morningFare);
  const [evening, setEvening] = useState(getNewPlan().eveningFare);
  const [showErrors, setShowErrors] = useState(false);

  const total = morning + evening;
  const morningError = total === 0 ? 'Enter at least one fare.' : getTooHighError(morning);
  const eveningError = getTooHighError(evening);

  function next() {
    Keyboard.dismiss();

    if (morningError || eveningError) {
      setShowErrors(true);
    } else {
      updateNewPlan({ morningFare: morning, eveningFare: evening });
      router.push('/create-plan/travel-days');
    }
  }

  return (
    <FormPage
      header="Create transport plan"
      step={2}
      steps={7}
      title="What's your daily fare?"
      subtitle="How much do you spend on transport each day?"
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <AmountField
        label="Morning fare"
        placeholder="800"
        amount={morning}
        onChange={setMorning}
        error={showErrors ? morningError : ''}
      />
      <AmountField
        label="Evening fare"
        placeholder="1,200"
        amount={evening}
        onChange={setEvening}
        error={showErrors ? eveningError : ''}
      />
      <BalanceCard label="DAILY FARE" amount={total} note="Morning + evening fare">
        <View style={styles.line} />
      </BalanceCard>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  line: {
    height: 5,
    marginTop: 14,
    borderRadius: 2.5,
    backgroundColor: colors.brand.orange,
  },
});
