import { router } from 'expo-router';
import { useEffect } from 'react';

import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { TransferAmount } from '@/components/transfer-amount';
import { WithdrawalResultSheet } from '@/components/withdrawal-result-sheet';
import { useLatestWithdrawal } from '@/helpers/withdrawal';

export default function SendingFareScreen() {
  const status = useLatestWithdrawal()?.status;
  const sent = status === 'sent';

  useEffect(() => {
    if (status === 'pending') router.replace('/withdraw/pending');
  }, [status]);

  return (
    <>
      <StatusPage label="IN PROGRESS · DEMO" title="Sending your fare">
        <TransferAmount label="Transfer amount" />
        <ProgressList
          steps={[
            { title: 'Transfer sent', note: 'Request sent to our partner', state: 'done' },
            {
              title: 'Processing',
              note: sent ? 'Done' : 'Waiting for confirmation',
              state: sent ? 'done' : 'now',
            },
            {
              title: 'Final result',
              note: sent ? 'Confirmed' : 'Not confirmed yet',
              state: sent ? 'done' : 'later',
            },
          ]}
        />
        <InfoBox
          color="warm"
          title="Please note"
          text="Don't send another transfer while this is processing."
        />
      </StatusPage>

      <WithdrawalResultSheet />
    </>
  );
}
