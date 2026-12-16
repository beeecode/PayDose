import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { CodeInput } from '@/components/code-input';
import { FormPage } from '@/components/form-page';
import { newAccount } from '@/data/new-account';
import { openOnly } from '@/helpers/open-only';

// True for PINs like 0000, 1234 and 4321.
function isEasyPin(pin: string) {
  const sameDigit = pin === pin[0].repeat(4);
  const inOrder = '01234567890'.includes(pin) || '09876543210'.includes(pin);
  return sameDigit || inOrder;
}

export default function CreatePinScreen() {
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');
  const [pinError, setPinError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const confirmInput = useRef<TextInputInstance>(null);

  function changePin(text: string) {
    setPin(text);
    setPinError('');

    // A new PIN must be confirmed again.
    setConfirm('');
    setConfirmError('');

    if (text.length < 4) return;

    if (isEasyPin(text)) {
      setPin('');
      setPinError('That PIN is easy to guess. Try another.');
    } else {
      confirmInput.current?.focus();
    }
  }

  function changeConfirm(text: string) {
    setConfirm(text);
    setConfirmError('');
  }

  function createAccount() {
    if (pin.length < 4) {
      setPinError('Enter all four digits.');
    } else if (confirm.length < 4) {
      setConfirmError('Enter your PIN again.');
    } else if (confirm !== pin) {
      setConfirm('');
      setConfirmError('PINs do not match. Try again.');
    } else {
      newAccount.pin = pin;
      newAccount.verified = false;
      openOnly('/register/account-created');
    }
  }

  return (
    <FormPage
      header="Create account"
      step={6}
      title="Your money. Your PIN."
      subtitle="Choose a 4-digit PIN to approve withdrawals and secure actions."
      footer={<Button title="Create my account" color="blue" onPress={createAccount} />}>
      <CodeInput
        kind="pin"
        label="New PIN"
        autoFocus
        value={pin}
        onChange={changePin}
        error={pinError}
      />
      <CodeInput
        kind="pin"
        label="Confirm PIN"
        inputRef={confirmInput}
        value={confirm}
        onChange={changeConfirm}
        error={confirmError}
      />
    </FormPage>
  );
}
