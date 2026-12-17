import { useRef, useState } from 'react';
import { Keyboard, type TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PasswordField } from '@/components/password-field';

// Returns what is missing, or nothing if the password is good.
function checkPassword(password: string) {
  if (password.length < 8) return 'Use at least 8 characters.';
  if (!/[a-z]/i.test(password)) return 'Add a letter.';
  if (!/\d/.test(password)) return 'Add a number.';
  if (!/[^a-z\d\s]/i.test(password)) return 'Add a symbol, like ! or #.';
  return '';
}

type Props = {
  header: string;
  step?: number;
  title: string;
  subtitle: string;
  label: string;
  buttonTitle: string;
  // The new password must be different from this one.
  oldPassword?: string;
  onDone: (password: string) => void;
};

// The page for choosing a password and typing it again.
export function PasswordPage({
  header,
  step,
  title,
  subtitle,
  label,
  buttonTitle,
  oldPassword,
  onDone,
}: Props) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const confirmInput = useRef<TextInputInstance>(null);

  const isOld = password !== '' && password === oldPassword;
  const passwordError = isOld ? 'You use this password now.' : checkPassword(password);
  const confirmError = confirm === password ? '' : 'The passwords do not match.';

  function next() {
    Keyboard.dismiss();

    if (passwordError || confirmError) {
      setShowErrors(true);
    } else {
      onDone(password);
    }
  }

  return (
    <FormPage
      header={header}
      step={step}
      title={title}
      subtitle={subtitle}
      footer={<Button title={buttonTitle} color="blue" onPress={next} />}>
      <PasswordField
        label={label}
        placeholder="Type a password"
        autoComplete="new-password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => confirmInput.current?.focus()}
        value={password}
        onChangeText={setPassword}
        error={showErrors ? passwordError : ''}
      />
      <PasswordField
        inputRef={confirmInput}
        label="Confirm password"
        placeholder="Type it again"
        autoComplete="new-password"
        returnKeyType="done"
        value={confirm}
        onChangeText={setConfirm}
        error={showErrors ? confirmError : ''}
      />

      <InfoBox
        title="Password requirements"
        text="At least 8 characters. Use letters, numbers and symbols."
      />
    </FormPage>
  );
}
