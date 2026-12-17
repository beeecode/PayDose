import { router } from 'expo-router';

import { BalanceCard } from '@/components/balance-card';
import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { useAccount } from '@/data/account';
import { toNaira } from '@/helpers/money';

export default function AvailableBalanceScreen() {
  const { available, saved } = useAccount();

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
          text="You get one day's fare on each travel day. Then you can withdraw it."
        />
      )}
      <InfoBox
        color="warm"
        title="Leave enough for the fee"
        text="Your withdrawal and the fee must fit your available balance. The fee is ₦0 (sample)."
      />
    </FormPage>
  );
}
