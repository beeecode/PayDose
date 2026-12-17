import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { LoginLink } from '@/components/login-link';
import { TextField } from '@/components/text-field';
import { updateAccount } from '@/data/account';
import { isMobileNumber } from '@/helpers/contact';

export default function PhoneNumberScreen() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  function changePhone(text: string) {
    // The field already shows +234, so remove it from pasted numbers.
    setPhone(text.replace(/^\s*\+?234\s*/, ''));
    setError('');
  }

  function sendCode() {
    if (isMobileNumber(phone)) {
      const digits = phone.replace(/\D/g, '');
      const lastDigits = digits.slice(-4);
      updateAccount({ phone: digits });
      router.push({ pathname: '/register/phone-code', params: { lastDigits } });
    } else {
      setError('Enter a number like 803 123 4567.');
    }
  }

  return (
    <FormPage
      header="Create account"
      step={1}
      title="Let's get moving."
      subtitle="Enter your phone number to create your account."
      footer={
        <>
          <Button title="Send code" color="blue" onPress={sendCode} />
          <View style={styles.login}>
            <LoginLink />
          </View>
        </>
      }>
      <TextField
        label="Phone number"
        icon="phone"
        prefix="+234"
        placeholder="800 000 0000"
        keyboardType="phone-pad"
        autoComplete="tel"
        maxLength={20}
        value={phone}
        onChangeText={changePhone}
        error={error}
      />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  login: {
    marginBottom: 16,
  },
});
