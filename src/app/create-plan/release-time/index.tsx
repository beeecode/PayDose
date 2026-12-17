import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PickerField } from '@/components/picker-field';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import { formatTime } from '@/helpers/dates';

export default function ReleaseTimeScreen() {
  const [time, setTime] = useState(getNewPlan().releaseTime);

  function next() {
    updateNewPlan({ releaseTime: time });
    router.push('/create-plan/unused-fare');
  }

  return (
    <FormPage
      header="Create transport plan"
      step={5}
      steps={7}
      title="Choose a time"
      subtitle="Get your fare in your wallet on the days you choose."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <PickerField
        label="Fare release time"
        mode="time"
        value={time}
        text={`${formatTime(time)} · WAT`}
        onChange={setTime}
      />
      <InfoBox
        title="No need to claim your fare"
        text="Once available, withdraw it to your own verified bank account."
      />
    </FormPage>
  );
}
