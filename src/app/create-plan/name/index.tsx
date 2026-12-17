import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { TextField } from '@/components/text-field';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';

const LONGEST_NAME = 30;

export default function PlanNameScreen() {
  const [name, setName] = useState(getNewPlan().name);
  const [error, setError] = useState('');

  function changeName(text: string) {
    setName(text);
    setError('');
  }

  function next() {
    Keyboard.dismiss();

    if (!name.trim()) {
      setError('Enter a name for your plan.');
    } else {
      updateNewPlan({ name: name.trim() });
      router.push('/create-plan/daily-fare');
    }
  }

  return (
    <FormPage
      header="Create transport plan"
      step={1}
      steps={7}
      title="Name your plan."
      subtitle="Pick a name you'll remember."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <TextField
        label="Plan name"
        icon="bus"
        placeholder="Work commute"
        maxLength={LONGEST_NAME}
        returnKeyType="done"
        value={name}
        onChangeText={changeName}
        error={error}
      />
    </FormPage>
  );
}
