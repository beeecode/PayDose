import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Keyboard, StyleSheet, type TextInputInstance, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { PasswordField } from '@/components/password-field';
import { TextField } from '@/components/text-field';
import { TextLink } from '@/components/text-link';
import { useAccount } from '@/data/account';
import { isEmail, isMobileNumber } from '@/helpers/contact';
import { isCorrectPassword } from '@/helpers/is-correct-password';
import { openOnly } from '@/helpers/open-only';

export default function LoginScreen() {
  const { verified } = useAccount();
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [accountError, setAccountError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const passwordInput = useRef<TextInputInstance>(null);

  function changeAccount(text: string) {
    setAccount(text);
    setAccountError('');
    setPasswordError('');
  }

  function changePassword(text: string) {
    setPassword(text);
    setPasswordError('');
  }

  function logIn() {
    Keyboard.dismiss();

    if (!isEmail(account.trim()) && !isMobileNumber(account)) {
      setAccountError('Enter your email or phone number.');
    } else if (!password) {
      setPasswordError('Enter your password.');
    } else if (!isCorrectPassword(password)) {
      setPasswordError('Those details do not match. Try again.');
    } else {
      openOnly(verified ? '/home' : '/identity/introduction');
    }
  }

  function forgotPassword() {
    // Empty the field, ready for the new password.
    changePassword('');
    router.push({ pathname: '/login/forgot-password', params: { typed: account } });
  }

  return (
    <FormPage
      header="Log in"
      title="Good to see you."
      subtitle="Log in to your account."
      footer={
        <>
          <Button title="Log in" color="blue" onPress={logIn} />
          <View style={styles.forgot}>
            <TextLink title="Forgot password?" onPress={forgotPassword} />
          </View>
        </>
      }>
      <TextField
        label="Email or phone"
        icon="person"
        placeholder="tobi@example.com"
        keyboardType="email-address"
        autoComplete="username"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordInput.current?.focus()}
        value={account}
        onChangeText={changeAccount}
        error={accountError}
      />
      <PasswordField
        inputRef={passwordInput}
        label="Password"
        placeholder="Type your password"
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={logIn}
        value={password}
        onChangeText={changePassword}
        error={passwordError}
      />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  forgot: {
    marginBottom: 16,
  },
});
