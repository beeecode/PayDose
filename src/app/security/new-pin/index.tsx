import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { NewPinPage } from '@/components/new-pin-page';
import { Popup } from '@/components/popup';
import { getAccount, updateAccount } from '@/data/account';

export default function NewPinScreen() {
  const [oldPin] = useState(getAccount().pin);
  const [updated, setUpdated] = useState(false);

  function savePin(pin: string) {
    Keyboard.dismiss();
    updateAccount({ pin });
    setUpdated(true);
  }

  function close() {
    setUpdated(false);
    router.back();
  }

  return (
    <>
      <NewPinPage
        header="Security"
        title="Choose a new PIN."
        subtitle="You will use it to approve withdrawals and secure actions."
        buttonTitle="Change PIN"
        oldPin={oldPin}
        onDone={savePin}
      />

      <Popup
        visible={updated}
        title="PIN updated"
        message="Use your new PIN from now on."
        onBack={close}>
        <Button title="Done" color="blue" small onPress={close} />
      </Popup>
    </>
  );
}
