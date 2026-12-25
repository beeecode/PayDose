import { router } from 'expo-router';

import { BalanceCard } from '@/components/balance-card';
import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { toNaira } from '@/helpers/money';
import { getReleaseText } from '@/helpers/plan';

export default function AvailableBalanceScreen() {
  const { available, saved } = useAccount();
  const { weekly } = usePlan();

  return (
    <FormPage
      header="Withdraw money"
      step={1}
      steps={4}
      title="Your available balance"
      subtitle="This is the most you can withdraw now."
      footer={
        <Button title="Edit withdrawal amount" color="blue" onPress={() => router.back()} />
      }>
      <BalanceCard
        label="AVAILABLE BALANCE"
        amount={available}
        note={`Saved fare ${toNaira(saved)}`}
      />
      {saved > 0 && (
        <InfoBox
          title="Saved fare is locked"
          text={`${getReleaseText(weekly)} Then you can withdraw it.`}
        />
      )}
      <InfoBox
        color="plain"
        title="Withdrawals are free"
        text="PayDose charges no fee to send money to your bank account."
      />
    </FormPage>
  );
}
