import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { PasswordPage } from '@/components/password-page';
import { Popup } from '@/components/popup';

export default function ResetPasswordScreen() {
  const [updated, setUpdated] = useState(false);

  // Goes back to Log in and closes the recovery pages.
  function logIn() {
    setUpdated(false);
    router.dismissTo('/login');
  }

  return (
    <>
      <PasswordPage
        header="Recover account"
        title="A fresh start."
        subtitle="Choose a new secure password."
        label="New password"
        buttonTitle="Reset password"
        onDone={() => setUpdated(true)}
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
