import { BalanceCard } from '@/components/balance-card';
import { FormPage } from '@/components/form-page';
import { PlanRules } from '@/components/plan-rules';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';

export default function SavedFareRulesScreen() {
  const { saved } = useAccount();
  const { returnUnused, weekly } = usePlan();

  return (
    <FormPage
      header="Saved fare"
      title="This money has a purpose."
      subtitle="Future fare stays locked until its scheduled day."
      footer={null}>
      <BalanceCard
        label="SAVED FARE"
        amount={saved}
        note="Locked until release"
        chip="Protected"
        canHide
      />
      <PlanRules returnUnused={returnUnused} weekly={weekly} />
    </FormPage>
  );
}
