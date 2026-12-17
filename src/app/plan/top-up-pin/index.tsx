import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { PinPage } from '@/components/pin-page';
import { SuccessSheet } from '@/components/success-sheet';
import { getAccount, updateAccount } from '@/data/account';
import { getPlan, updatePlan } from '@/data/plan';
import { addTransaction } from '@/data/transactions';
import { formatDate } from '@/helpers/dates';
import { toNaira } from '@/helpers/money';
import { openOnly } from '@/helpers/open-only';
import { getTopUp } from '@/helpers/plan';

export default function TopUpPinScreen() {
  const { count } = useLocalSearchParams<{ count: string }>();
  // Keeps the numbers on this screen after the plan changes.
  const [{ newDays, newPayday, total }] = useState(() => getTopUp(getPlan(), Number(count)));
  const [savedBefore] = useState(getAccount().saved);
  const [added, setAdded] = useState(false);

  function addFare() {
    const { available, saved } = getAccount();
    const { travelDays, todaysFare } = getPlan();
    updateAccount({ available: available - total, saved: saved + total });
    addTransaction({ kind: 'topUp', amount: total });
    updatePlan({
      travelDays: [...travelDays, ...newDays],
      payday: newPayday,
      // Today's fare is used last.
      todaysFare: Math.min(todaysFare, available - total),
    });
    setAdded(true);
  }

  function backToPlans() {
    setAdded(false);
    openOnly('/plans');
  }

  return (
    <>
      <PinPage
        header="Confirm top-up"
        title="Confirm your top-up."
        subtitle="Confirm the extra fare you want to save."
        button={`Save ${toNaira(total)}`}
        onCorrectPin={addFare}
      />

      <SuccessSheet
        visible={added}
        title="Fare added"
        message="Your saved fare has increased."
        details={[
          { label: 'Top-up amount', value: toNaira(total) },
          { label: 'Previous saved fare', value: toNaira(savedBefore) },
          { label: 'Updated saved fare', value: toNaira(savedBefore + total), important: true },
        ]}
        note={`Your next payday is now ${formatDate(newPayday)}. This is only a demo.`}
        onBack={backToPlans}>
        <Button title="Back to plans" color="blue" small onPress={backToPlans} />
      </SuccessSheet>
    </>
  );
}
