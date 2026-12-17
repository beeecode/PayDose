import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { SuccessSheet } from '@/components/success-sheet';
import { updateAccount, useAccount } from '@/data/account';
import { openOnly } from '@/helpers/open-only';

// In the demo, every NIN passes except this one.
const WRONG_NIN = '00000000000';
const CHECK_TIME = 3000;

export default function CheckingScreen() {
  const { nin } = useAccount();
  const [verified, setVerified] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Pretends to wait for the identity company.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (nin === WRONG_NIN) {
        router.replace('/identity/problem');
      } else {
        updateAccount({ verified: true });
        setVerified(true);
        setSheetOpen(true);
      }
    }, CHECK_TIME);

    return () => clearTimeout(timer);
  }, [nin]);

  function setUpDepositAccount() {
    setSheetOpen(false);
    openOnly('/identity/deposit-account');
  }

  return (
    <>
      <StatusPage label="IN PROGRESS · DEMO" title="Checking your identity">
        <ProgressList
          steps={[
            {
              title: 'ID check sent',
              note: 'Details sent to the identity company',
              state: 'done',
            },
            {
              title: 'Checking your identity',
              note: verified ? 'Confirmed' : 'Waiting for confirmation',
              state: verified ? 'done' : 'now',
            },
            { title: 'Add money', note: 'Available once verified', state: 'later' },
          ]}
        />
        <InfoBox
          color="warm"
          title="Please note"
          text="You can add money once your identity is verified."
        />
      </StatusPage>

      <SuccessSheet
        visible={sheetOpen}
        title="Identity verified"
        message="Your identity is verified in this demo."
        details={[
          { label: 'Identity status', value: 'Verified' },
          { label: 'Deposit account', value: 'Not set up yet', important: true },
        ]}
        note="You can now set up your deposit account."
        onBack={setUpDepositAccount}>
        <Button title="Set up deposit account" color="blue" small onPress={setUpDepositAccount} />
      </SuccessSheet>
    </>
  );
}
