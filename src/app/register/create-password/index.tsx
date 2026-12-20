import { router } from 'expo-router';

import { PasswordPage } from '@/components/password-page';
import { updateAccount } from '@/data/account';

export default function CreatePasswordScreen() {
  function savePassword(password: string) {
    updateAccount({ password });
    router.push('/register/create-pin');
  }

  return (
    <PasswordPage
      header="Create account"
      step={4}
      title="Create a password."
      subtitle="Use a strong, unique password."
      label="Password"
      buttonTitle="Continue"
      onDone={savePassword}
    />
  );
}
