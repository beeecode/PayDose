import { router } from 'expo-router';

import { BalanceCard } from '@/components/balance-card';
import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { getAccount } from '@/data/account';
import { getNewPlan } from '@/data/new-plan';
import { toNaira } from '@/helpers/money';
import { getPlanTotals } from '@/helpers/plan';

export default function SaveFareScreen() {
  const { available } = getAccount();
  const { total } = getPlanTotals(getNewPlan());

  return (
    <FormPage
      header="Save fare for your plan"
      title="Ready to save."
      subtitle="Use your available balance to start the plan."
      footer={
        <Button
          title="Confirm amount"
          color="blue"
          onPress={() => router.push('/create-plan/confirm')}
        />
      }>
      <BalanceCard
        label="AVAILABLE BALANCE · DEMO"
        amount={available}
        note={`Fare needed ${toNaira(total)}`}
      />
      <InfoBox
        title="After starting"
        text={`${toNaira(total)} saved · ${toNaira(available - total)} available (demo).`}
      />
    </FormPage>
  );
}
