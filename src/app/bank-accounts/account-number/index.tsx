import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { TextField } from '@/components/text-field';
import { getAccount } from '@/data/account';
import { getNewBankAccount, updateNewBankAccount } from '@/data/new-bank-account';

const NUMBER_LENGTH = 10;

export default function AccountNumberScreen() {
  const { bankName } = getNewBankAccount();
  const [number, setNumber] = useState('');
  const [error, setError] = useState('');

  function changeNumber(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, NUMBER_LENGTH);
    setNumber(digits);
    setError('');

    // The number keypad has no Done key, so close it after the last digit.
    if (digits.length === NUMBER_LENGTH) {
      Keyboard.dismiss();
    }
  }

  function verify() {
    const alreadySaved = getAccount().bankAccounts.some(
      (account) => account.bankName === bankName && account.number === number,
    );

    if (number.length < NUMBER_LENGTH) {
      setError('Enter all 10 digits.');
    } else if (alreadySaved) {
      setError('You already saved this account.');
    } else {
      Keyboard.dismiss();
      updateNewBankAccount({ number });
      router.push('/bank-accounts/checking');
    }
  }

  return (
    <FormPage
      header="Add bank account"
      title="Your account number."
      subtitle="Enter your own 10-digit account number."
      footer={<Button title="Verify account" color="blue" onPress={verify} />}>
      <TextField label="Bank" icon="wallet" editable={false} value={bankName} />
      <TextField
        label="Account number"
        icon="wallet"
        placeholder="10 digits"
        keyboardType="number-pad"
        autoComplete="off"
        value={number}
        onChangeText={changeNumber}
        error={error}
      />
      <InfoBox
        title="Account ownership"
        text="Our partner checks your name and confirms the account is yours."
      />
      <InfoBox
        color="plain"
        title="This is a demo"
        text="Please do not type your real account number. Type any 10 digits instead."
      />
    </FormPage>
  );
}
