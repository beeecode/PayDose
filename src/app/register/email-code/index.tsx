import { router, useLocalSearchParams } from 'expo-router';

import { CodePage } from '@/components/code-page';

export default function EmailCodeScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();

  return (
    <CodePage
      header="Create account"
      step={3}
      title="Check your email."
      subtitle={`Enter the six-digit code sent to ${email}.`}
      buttonTitle="Verify email"
      onVerified={() => router.push('/register/create-password')}
    />
  );
}
