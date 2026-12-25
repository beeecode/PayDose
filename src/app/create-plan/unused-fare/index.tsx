import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { ChoiceCard } from '@/components/choice-card';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PlanReview } from '@/components/plan-review';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import { getUnusedFareText } from '@/helpers/plan';

export default function UnusedFareScreen() {
  const [returnUnused, setReturnUnused] = useState(getNewPlan().returnUnused);
  const { weekly } = getNewPlan();
  const [reviewOpen, setReviewOpen] = useState(false);

  function openReview() {
    updateNewPlan({ returnUnused });
    setReviewOpen(true);
  }

  function next() {
    setReviewOpen(false);
    router.push('/create-plan/rules');
  }

  return (
    <>
      <FormPage
        header="Create transport plan"
        step={6}
        steps={7}
        title="What if you don't use it?"
        subtitle="Choose what happens to fare you don't spend."
        footer={<Button title="Continue" color="blue" onPress={openReview} />}>
        <ChoiceCard
          title="Keep in wallet"
          text={getUnusedFareText(false, weekly)}
          chosen={!returnUnused}
          onPress={() => setReturnUnused(false)}
        />
        <ChoiceCard
          title="Return to saved fare"
          text={getUnusedFareText(true, weekly)}
          chosen={returnUnused}
          onPress={() => setReturnUnused(true)}
        />
        <InfoBox
          title="Your choice"
          text="Next, check your plan. We'll show you the savings rules before you start."
        />
      </FormPage>

      <PlanReview visible={reviewOpen} onClose={() => setReviewOpen(false)} onNext={next} />
    </>
  );
}
