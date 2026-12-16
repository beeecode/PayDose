import { router } from 'expo-router';

import { CodePage } from '@/components/code-page';

export default function ResetCodeScreen() {
  return (
    <CodePage
      header="Recover account"
      title="Check your code."
      subtitle="Enter the code sent to your email or phone."
      label="Reset code"
      buttonTitle="Verify code"
      onVerified={() => router.push('/login/reset-password')}
    />
  );
}
