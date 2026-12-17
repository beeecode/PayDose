import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { PinPage } from '@/components/pin-page';
import { SuccessSheet } from '@/components/success-sheet';
import { getAccount, updateAccount } from '@/data/account';
import { getNewPlan, resetNewPlan } from '@/data/new-plan';
import { updatePlan } from '@/data/plan';
import { addTransaction } from '@/data/transactions';
import { toNaira } from '@/helpers/money';
import { openOnly } from '@/helpers/open-only';
import { getPlanTotals, getUnusedFareText } from '@/helpers/plan';

export default function ConfirmPlanScreen() {
  // Keeps the plan on this screen after the form is cleared.
  const [plan] = useState(getNewPlan);
  const [started, setStarted] = useState(false);

  const { dailyFare, travelDays, total } = getPlanTotals(plan);
  const unusedFareText = getUnusedFareText(plan.returnUnused);

  function startPlan() {
    if (!plan.payday) return;

    const { available, saved } = getAccount();
    updateAccount({ available: available - total, saved: saved + total });
    addTransaction({ kind: 'fareSaved', amount: total });
    updatePlan({
      active: true,
      name: plan.name,
      dailyFare,
      days: plan.days,
      travelDays,
      payday: plan.payday,
      releaseTime: plan.releaseTime,
      returnUnused: plan.returnUnused,
      currentDay: -1,
      skipped: [],
      todaysFare: 0,
    });
    resetNewPlan();
    setStarted(true);
  }

  function viewPlan() {
    setStarted(false);
    openOnly('/plans');
    router.push('/plan/started');
  }

  return (
    <>
      <PinPage
        header="Activate plan"
        title="Confirm your plan."
        subtitle="Check the fare amount and your unused fare choice."
        button="Activate plan"
        onCorrectPin={startPlan}>
        <InfoBox title={`Save ${toNaira(total)}`} text={unusedFareText} />
      </PinPage>

      <SuccessSheet
        visible={started}
        title="Plan started"
        message="Your transport fare is now protected."
        details={[
          { label: 'Saved fare', value: toNaira(total) },
          { label: 'Daily fare', value: toNaira(dailyFare) },
          { label: 'Travel days', value: String(travelDays.length), important: true },
        ]}
        note={`${unusedFareText} This is only a demo.`}
        onBack={viewPlan}>
        <Button title="View plan" color="blue" small onPress={viewPlan} />
      </SuccessSheet>
    </>
  );
}
