import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { TextField } from '@/components/text-field';
import { isEmail, isMobileNumber } from '@/helpers/contact';

export default function ForgotPasswordScreen() {
  // What the user already typed on the Log in screen.
  const { typed = '' } = useLocalSearchParams<{ typed?: string }>();

  const [account, setAccount] = useState(typed);
  const [error, setError] = useState('');

  function changeAccount(text: string) {
    setAccount(text);
    setError('');
  }

  function sendCode() {
    Keyboard.dismiss();

    if (isEmail(account.trim()) || isMobileNumber(account)) {
      // Never say whether the account exists.
      router.push('/login/reset-code');
    } else {
      setError('Enter your email or phone number.');
    }
  }

  return (
    <FormPage
      header="Recover account"
      title="Let's get you back in."
      subtitle="Enter your account email or phone number."
      footer={<Button title="Send reset code" color="blue" onPress={sendCode} />}>
      <TextField
        label="Email or phone"
        icon="person"
        placeholder="tobi@example.com"
        keyboardType="email-address"
        autoComplete="username"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="send"
        onSubmitEditing={sendCode}
        value={account}
        onChangeText={changeAccount}
        error={error}
      />
    </FormPage>
  );
}
