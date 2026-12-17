import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { Checkbox } from '@/components/checkbox';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { LogOutLink } from '@/components/log-out-link';
import { TextField } from '@/components/text-field';
import { updateAccount, useAccount } from '@/data/account';
import { openOnly } from '@/helpers/open-only';

const NIN_LENGTH = 11;

export default function NinScreen() {
  const { firstName, lastName } = useAccount();
  const [nin, setNin] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [ninError, setNinError] = useState('');
  const [agreeError, setAgreeError] = useState('');

  function changeNin(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, NIN_LENGTH);
    setNin(digits);
    setNinError('');

    // The number keypad has no Done key, so close it after the last digit.
    if (digits.length === NIN_LENGTH) {
      Keyboard.dismiss();
    }
  }

  function changeAgreed(checked: boolean) {
    setAgreed(checked);
    setAgreeError('');
  }

  function checkIdentity() {
    Keyboard.dismiss();

    if (nin.length < NIN_LENGTH) {
      setNinError('Enter all 11 digits.');
    }
    if (!agreed) {
      setAgreeError('Tick the box to continue.');
    }
    if (nin.length === NIN_LENGTH && agreed) {
      updateAccount({ nin });
      openOnly('/identity/checking');
    }
  }

  return (
    <FormPage
      header="Account verification"
      title="Enter your NIN."
      subtitle={`We will check that it belongs to ${firstName} ${lastName}.`}
      footer={
        <>
          <Button title="Check my identity" color="blue" onPress={checkIdentity} />
          <LogOutLink />
        </>
      }>
      <TextField
        label="NIN"
        icon="person"
        placeholder="11 digits"
        keyboardType="number-pad"
        autoComplete="off"
        value={nin}
        onChangeText={changeNin}
        error={ninError}
      />
      <Checkbox
        label="I agree that PayDose can share my name and NIN with an identity company to check them."
        checked={agreed}
        onChange={changeAgreed}
        error={agreeError}
      />
      <InfoBox
        title="This is a demo"
        text="Please do not type your real NIN. Type any 11 digits instead. Nothing is sent."
      />
    </FormPage>
  );
}
