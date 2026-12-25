import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { PlanRules } from '@/components/plan-rules';
import { getNewPlan } from '@/data/new-plan';
import { openSaveFare } from '@/helpers/open-save-fare';

export default function PlanRulesScreen() {
  return (
    <FormPage
      header="Fare protection"
      step={7}
      steps={7}
      title="Protect tomorrow."
      subtitle="Read the rules before saving your fare."
      footer={<Button title="Agree & continue" color="blue" onPress={openSaveFare} />}>
      <PlanRules returnUnused={getNewPlan().returnUnused} weekly={getNewPlan().weekly} />
    </FormPage>
  );
}
