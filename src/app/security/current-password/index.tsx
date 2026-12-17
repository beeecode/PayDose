import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { PasswordField } from '@/components/password-field';
import { isCorrectPassword } from '@/helpers/is-correct-password';

export default function CurrentPasswordScreen() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function changePassword(text: string) {
    setPassword(text);
    setError('');
  }

  function next() {
    Keyboard.dismiss();

    if (!password) {
      setError('Enter your current password.');
    } else if (!isCorrectPassword(password)) {
      setError('Wrong password. Try again.');
    } else {
      // Replaces this page, so Back goes to the security options.
      router.replace('/security/new-password');
    }
  }

  return (
    <FormPage
      header="Security"
      title="Change password."
      subtitle="First, enter the password you use now."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
      <PasswordField
        label="Current password"
        placeholder="Type your password"
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={next}
        value={password}
        onChangeText={changePassword}
        error={error}
      />
    </FormPage>
  );
}
