import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { PasswordPage } from '@/components/password-page';
import { Popup } from '@/components/popup';
import { getAccount, updateAccount } from '@/data/account';

export default function NewPasswordScreen() {
  const [oldPassword] = useState(getAccount().password);
  const [updated, setUpdated] = useState(false);

  function savePassword(password: string) {
    updateAccount({ password });
    setUpdated(true);
  }

  function close() {
    setUpdated(false);
    router.back();
  }

  return (
    <>
      <PasswordPage
        header="Security"
        title="A fresh start."
        subtitle="Choose a new secure password."
        label="New password"
        buttonTitle="Change password"
        oldPassword={oldPassword}
        onDone={savePassword}
      />

      <Popup
        visible={updated}
        title="Password updated"
        message="Use your new password next time you log in."
        onBack={close}>
        <Button title="Done" color="blue" small onPress={close} />
      </Popup>
    </>
  );
}
