import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { TransferAmount } from '@/components/transfer-amount';
import { WithdrawalResultSheet } from '@/components/withdrawal-result-sheet';
import { openOnly } from '@/helpers/open-only';
import { openReceipt, useLatestWithdrawal } from '@/helpers/withdrawal';

export default function TransferPendingScreen() {
  const id = useLatestWithdrawal()?.id ?? '';

  return (
    <>
      <StatusPage label="IN PROGRESS · DEMO" title="Transfer pending">
        <TransferAmount label="Transfer amount" />
        <ProgressList
          steps={[
            { title: 'Transfer sent', note: 'Request received', state: 'done' },
            { title: 'Waiting for confirmation', note: 'Not confirmed yet', state: 'now' },
            { title: 'Final result', note: 'Not confirmed yet', state: 'later' },
          ]}
        />
        <InfoBox
          color="warm"
          title="Please note"
          text="Money may be held temporarily. Don't send it again."
        />
        <Button title="View details" color="blue" small onPress={() => openReceipt(id)} />
        <Button title="Go to wallet" color="pale" small onPress={() => openOnly('/wallet')} />
      </StatusPage>

      <WithdrawalResultSheet />
    </>
  );
}
