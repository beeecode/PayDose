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
import { getPlanTotals, getReleaseName, getUnusedFareText } from '@/helpers/plan';

export default function ConfirmPlanScreen() {
  // Keeps the plan on this screen after the form is cleared.
  const [plan] = useState(getNewPlan);
  const [started, setStarted] = useState(false);

  const { dailyFare, travelDays, total, fee, toPay } = getPlanTotals(plan);
  const unusedFareText = getUnusedFareText(plan.returnUnused, plan.weekly);

  function startPlan() {
    if (!plan.payday) return;

    const { available, saved } = getAccount();
    updateAccount({ available: available - toPay, saved: saved + total });
    addTransaction({ kind: 'fee', amount: fee });
    addTransaction({ kind: 'fareSaved', amount: total });
    updatePlan({
      active: true,
      name: plan.name,
      dailyFare,
      days: plan.days,
      travelDays,
      payday: plan.payday,
      releaseTime: plan.releaseTime,
      weekly: plan.weekly,
      returnUnused: plan.returnUnused,
      currentDay: -1,
      lastReleasedDay: -1,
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
        subtitle="Check the amount and your unused fare choice."
        button="Activate plan"
        onCorrectPin={startPlan}>
        <InfoBox
          title={`Pay ${toNaira(toPay)}`}
          text={`${toNaira(total)} saved fare and a ${toNaira(fee)} PayDose fee (1.5%). ${unusedFareText}`}
        />
      </PinPage>

      <SuccessSheet
        visible={started}
        title="Plan started"
        message="Your transport fare is now protected."
        details={[
          { label: 'Saved fare', value: toNaira(total) },
          { label: 'PayDose fee (1.5%)', value: toNaira(fee) },
          { label: 'Daily fare', value: toNaira(dailyFare) },
          { label: 'Fare release', value: getReleaseName(plan.weekly) },
          { label: 'Travel days', value: String(travelDays.length), important: true },
        ]}
        note={`${unusedFareText} This is only a demo.`}
        onBack={viewPlan}>
        <Button title="View plan" color="blue" small onPress={viewPlan} />
      </SuccessSheet>
    </>
  );
}
