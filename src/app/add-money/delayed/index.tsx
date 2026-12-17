import { router } from 'expo-router';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { openOnly } from '@/helpers/open-only';
import { openSupport } from '@/helpers/open-support';

export default function DepositDelayedScreen() {
  return (
    <StatusPage label="DELAYED" title="Deposit delayed" late>
      <ProgressList
        steps={[
          { title: 'Transfer started', note: 'Keep your bank receipt', state: 'done' },
          {
            title: 'Confirmation delayed',
            note: 'Contact support if it continues',
            state: 'late',
          },
          { title: 'Money added to wallet', note: 'Not confirmed yet', state: 'later' },
        ]}
      />
      <InfoBox
        color="warm"
        title="What to do"
        text="Keep your bank receipt. Get help if your money hasn't arrived."
      />
      <Button
        title="Check status"
        color="blue"
        small
        onPress={() => router.replace('/add-money/pending')}
      />
      <Button title="Get help" color="pale" small onPress={() => openSupport('transaction')} />
      <Button title="Go to wallet" color="pale" small onPress={() => openOnly('/wallet')} />
    </StatusPage>
  );
}
