import { InfoBox } from '@/components/info-box';
import { PinPage } from '@/components/pin-page';
import { getWithdrawal } from '@/data/withdrawal';
import { toNaira } from '@/helpers/money';
import { openOnly } from '@/helpers/open-only';
import { sendWithdrawal } from '@/helpers/send-withdrawal';

export default function WithdrawalPinScreen() {
  const { amount } = getWithdrawal();

  function send() {
    sendWithdrawal();
    openOnly('/withdraw/sending');
  }

  return (
    <PinPage
      header="Confirm withdrawal"
      step={4}
      steps={4}
      title="Confirm your withdrawal."
      subtitle="Enter your PIN to approve the total amount."
      button="Confirm withdrawal"
      link={{ title: 'Cancel withdrawal', onPress: () => openOnly('/wallet') }}
      onCorrectPin={send}>
      <InfoBox
        title={`Total to pay · ${toNaira(amount)}`}
        text="Withdrawals are free. Never share your PIN."
      />
    </PinPage>
  );
}
