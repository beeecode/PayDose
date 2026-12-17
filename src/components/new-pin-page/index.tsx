import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { CodeInput } from '@/components/code-input';
import { FormPage } from '@/components/form-page';

// True for PINs like 0000, 1234 and 4321.
function isEasyPin(pin: string) {
  const sameDigit = pin === pin[0].repeat(4);
  const inOrder = '01234567890'.includes(pin) || '09876543210'.includes(pin);
  return sameDigit || inOrder;
}

type Props = {
  header: string;
  step?: number;
  title: string;
  subtitle: string;
  buttonTitle: string;
  // The new PIN must be different from this one.
  oldPin?: string;
  onDone: (pin: string) => void;
};

// The page for choosing a PIN and typing it again.
export function NewPinPage({ buttonTitle, oldPin, onDone, ...page }: Props) {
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
    } else if (text === oldPin) {
      setPin('');
      setPinError('You use this PIN now. Try another.');
    } else {
      confirmInput.current?.focus();
    }
  }

  function changeConfirm(text: string) {
    setConfirm(text);
    setConfirmError('');
  }

  function finish() {
    if (pin.length < 4) {
      setPinError('Enter all four digits.');
    } else if (confirm.length < 4) {
      setConfirmError('Enter your PIN again.');
    } else if (confirm !== pin) {
      setConfirm('');
      setConfirmError('PINs do not match. Try again.');
    } else {
      onDone(pin);
    }
  }

  return (
    <FormPage {...page} footer={<Button title={buttonTitle} color="blue" onPress={finish} />}>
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
