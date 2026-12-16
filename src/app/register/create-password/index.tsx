import { router } from 'expo-router';

import { PasswordPage } from '@/components/password-page';

export default function CreatePasswordScreen() {
  return (
    <PasswordPage
      header="Create account"
      step={5}
      title="Create a password."
      subtitle="Use a strong, unique password."
      label="Password"
      buttonTitle="Continue"
      onDone={() => router.push('/register/create-pin')}
    />
  );
}
