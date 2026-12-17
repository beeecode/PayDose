import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { updateAccount, useAccount } from '@/data/account';
import { openOnly } from '@/helpers/open-only';

// In the demo, this NIN fails the first time. Checking again works.
const FAILING_NIN = '11111111111';
const SETUP_TIME = 3000;

export default function DepositAccountScreen() {
  const { nin } = useAccount();
  const { again } = useLocalSearchParams<{ again?: string }>();
  const [ready, setReady] = useState(false);

  // Pretends to wait for the bank.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (nin === FAILING_NIN && !again) {
        router.replace('/identity/deposit-problem');
      } else {
        updateAccount({ depositReady: true });
        setReady(true);
      }
    }, SETUP_TIME);

    return () => clearTimeout(timer);
  }, [nin, again]);

  return (
    <StatusPage
      label={ready ? 'READY · DEMO' : 'IN PROGRESS · DEMO'}
      title={ready ? 'Your account is ready' : 'Setting up your account'}
      done={ready}>
      <ProgressList
        steps={[
          { title: 'Identity verified', note: 'Done in this demo', state: 'done' },
          {
            title: 'Setting up your account',
            note: ready ? 'Confirmed' : 'Waiting for confirmation',
            state: ready ? 'done' : 'now',
          },
          {
            title: 'Account details',
            note: ready ? 'Ready when you add money' : 'Available when ready',
            state: ready ? 'done' : 'later',
          },
        ]}
      />
      {ready ? (
        <InfoBox title="Next step" text="Go to Home to add money for your first plan." />
      ) : (
        <InfoBox
          color="warm"
          title="Please note"
          text="Don't send money until your deposit account is ready."
        />
      )}
      <Button title="Go to Home" color="blue" small onPress={() => openOnly('/home')} />
    </StatusPage>
  );
}
