import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { ReviewTopUpSheet } from '@/components/review-top-up-sheet';
import { TextField } from '@/components/text-field';
import { TextLink } from '@/components/text-link';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { formatDate, formatShortDate } from '@/helpers/dates';
import { toNaira } from '@/helpers/money';
import { openAddMoney } from '@/helpers/open-add-money';
import { countDays, getTopUp } from '@/helpers/plan';

// A sample limit. It also catches typing mistakes.
const MOST_DAYS = 31;

export default function TopUpScreen() {
  const { available } = useAccount();
  const plan = usePlan();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [reviewing, setReviewing] = useState(false);

  const count = Number(text);
  const valid = count > 0 && count <= MOST_DAYS;
  const { newDays, newPayday, total, fee, toPay } = getTopUp(plan, valid ? count : 0);
  const notEnough = toPay > available;

  function changeText(newText: string) {
    setText(newText.replace(/\D/g, ''));
    setError('');
  }

  function next() {
    if (count === 0) {
      setError('Enter how many days to add.');
    } else if (!valid) {
      setError(`Add ${MOST_DAYS} days or fewer (sample).`);
    } else if (notEnough) {
      setError(`You need ${toNaira(toPay - available)} more in your available balance.`);
    } else {
      Keyboard.dismiss();
      setReviewing(true);
    }
  }

  function enterPin() {
    setReviewing(false);
    router.push({ pathname: '/plan/top-up-pin', params: { count } });
  }

  // Says which days the top-up pays for.
  function describeDays() {
    const first = formatShortDate(newDays[0]);
    const last = formatShortDate(newDays[count - 1]);
    const days = count === 1 ? `The new day is ${first}.` : `New days: ${first} to ${last}.`;
    const payday = `Your next payday becomes ${formatDate(newPayday)}.`;
    return `${days} ${payday} You also pay a ${toNaira(fee)} PayDose fee (1.5%).`;
  }

  return (
    <>
      <FormPage
        header="Add fare to plan"
        title="Stay on track."
        subtitle="Add more travel days to your plan."
        footer={
          <>
            <Button title="Continue" color="blue" onPress={next} />
            {!!error && notEnough && (
              <View style={styles.link}>
                <TextLink title="Add money" onPress={openAddMoney} />
              </View>
            )}
          </>
        }>
        <TextField
          label="Travel days to add"
          icon="calendar"
          placeholder="2"
          keyboardType="number-pad"
          autoComplete="off"
          maxLength={2}
          value={text}
          onChangeText={changeText}
          error={error}
        />
        {valid ? (
          <InfoBox
            title={`${countDays(count)} × ${toNaira(plan.dailyFare)} = ${toNaira(total)}`}
            text={describeDays()}
          />
        ) : (
          <InfoBox
            title={`Each day costs ${toNaira(plan.dailyFare)}`}
            text="New days come after your last travel day. Your next payday moves later. Each top-up has a 1.5% PayDose fee."
          />
        )}
        <InfoBox
          color="plain"
          title="Available balance"
          text={`You have ${toNaira(available)} to use for this top-up.`}
        />
      </FormPage>

      <ReviewTopUpSheet
        visible={reviewing}
        total={total}
        fee={fee}
        newPayday={newPayday}
        onConfirm={enterPin}
        onClose={() => setReviewing(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  link: {
    marginBottom: 16,
  },
});
