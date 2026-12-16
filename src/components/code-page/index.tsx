import { useState } from 'react';

import { Button } from '@/components/button';
import { CodeInput } from '@/components/code-input';
import { FormPage } from '@/components/form-page';
import { ResendCode } from '@/components/resend-code';

// In the demo, every code works except this one.
const WRONG_CODE = '000000';

type Props = {
  header: string;
  step?: number;
  title: string;
  subtitle: string;
  label?: string;
  buttonTitle: string;
  onVerified: () => void;
};

// The page for typing a code we sent by message or email.
export function CodePage({
  header,
  step,
  title,
  subtitle,
  label,
  buttonTitle,
  onVerified,
}: Props) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  function changeCode(text: string) {
    setCode(text);
    setError('');
  }

  function verify() {
    if (code.length < 6) {
      setError('Enter all six digits.');
    } else if (code === WRONG_CODE) {
      setCode('');
      setError('Wrong or expired code. Try again.');
    } else {
      onVerified();
    }
  }

  return (
    <FormPage
      header={header}
      step={step}
      title={title}
      subtitle={subtitle}
      footer={<Button title={buttonTitle} color="blue" onPress={verify} />}>
      <CodeInput
        kind="code"
        label={label}
        autoFocus
        value={code}
        onChange={changeCode}
        error={error}
      />
      <ResendCode onResend={() => changeCode('')} />
    </FormPage>
  );
}
