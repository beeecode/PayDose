import { type ReactNode, useRef, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { CodeInput } from '@/components/code-input';
import { FormPage } from '@/components/form-page';
import { TextLink } from '@/components/text-link';
import { isCorrectPin } from '@/helpers/is-correct-pin';

type Props = {
  header: string;
  step?: number;
  steps?: number;
  title: string;
  subtitle: string;
  button: string;
  link?: { title: string; onPress: () => void };
  children?: ReactNode;
  // Runs once, after the correct PIN.
  onCorrectPin: () => void;
};

// The page that asks for the PIN before money moves.
export function PinPage({ button, link, children, onCorrectPin, ...page }: Props) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const done = useRef(false);

  function changePin(text: string) {
    setPin(text);
    setError('');
  }

  function confirm() {
    // Stops a quick second tap from moving the money twice.
    if (done.current) return;

    if (pin.length < 4) {
      setError('Enter all four digits.');
    } else if (!isCorrectPin(pin)) {
      setPin('');
      setError('Wrong PIN. Try again.');
    } else {
      done.current = true;
      Keyboard.dismiss();
      onCorrectPin();
    }
  }

  return (
    <FormPage
      {...page}
      footer={
        <>
          <Button title={button} color="blue" onPress={confirm} />
          {link && (
            <View style={styles.link}>
              <TextLink {...link} />
            </View>
          )}
        </>
      }>
      <CodeInput
        kind="pin"
        label="Transaction PIN"
        autoFocus
        value={pin}
        onChange={changePin}
        error={error}
      />
      {children}
    </FormPage>
  );
}

const styles = StyleSheet.create({
  link: {
    marginBottom: 16,
  },
});
