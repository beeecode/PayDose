import { router, useLocalSearchParams } from 'expo-router';

import { CodePage } from '@/components/code-page';

export default function PhoneCodeScreen() {
  const { lastDigits } = useLocalSearchParams<{ lastDigits: string }>();

  // \u00A0 is a space that keeps the number on one line.
  const phone = `+234\u00A0•••\u00A0•••\u00A0${lastDigits}`;

  return (
    <CodePage
      header="Verify phone"
      step={2}
      title="Check your messages."
      subtitle={`Enter the six-digit code sent to ${phone}.`}
      buttonTitle="Verify phone"
      onVerified={() => router.push('/register/your-details')}
    />
  );
}
