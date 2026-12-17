import { router, useNavigation } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { PasswordPage } from '@/components/password-page';
import { Popup } from '@/components/popup';
import { updateAccount } from '@/data/account';
import { openOnly } from '@/helpers/open-only';

export default function ResetPasswordScreen() {
  const navigation = useNavigation();
  const [updated, setUpdated] = useState(false);

  function savePassword(password: string) {
    updateAccount({ password });
    setUpdated(true);
  }

  // Goes back to Log in and closes the recovery pages.
  function logIn() {
    setUpdated(false);

    const openPages = navigation.getState()?.routes ?? [];

    if (openPages.some(({ name }) => name === 'login/index')) {
      router.dismissTo('/login');
    } else {
      // The user came from Security, so this logs them out.
      openOnly('/onboarding/welcome');
      router.push('/login');
    }
  }

  return (
    <>
      <PasswordPage
        header="Recover account"
        title="A fresh start."
        subtitle="Choose a new secure password."
        label="New password"
        buttonTitle="Reset password"
        onDone={savePassword}
      />

      <Popup
        visible={updated}
        title="Password updated"
        message="Log in with your new password."
        onBack={logIn}>
        <Button title="Log in" color="blue" small onPress={logIn} />
      </Popup>
    </>
  );
}
