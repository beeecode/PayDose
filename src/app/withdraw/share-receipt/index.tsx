import { router, useLocalSearchParams } from 'expo-router';
import { Share } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { TransactionAmount } from '@/components/transaction-amount';
import { getTransactions } from '@/data/transactions';
import { toNaira } from '@/helpers/money';
import { getReceiptStatus } from '@/helpers/receipt-status';

export default function ShareReceiptScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const withdrawal = getTransactions().find((item) => item.id === id);
  if (!withdrawal) return null;

  const { status, amount } = withdrawal;
  const receiptStatus = getReceiptStatus(status);

  // Opens the phone's share menu. It sends only what the card shows.
  function share() {
    const lines = [
      'PayDose demo receipt. Not proof of payment.',
      `Amount: ${toNaira(amount)}`,
      `Status: ${receiptStatus.title}`,
      `Reference: ${id}`,
    ];
    Share.share({ message: lines.join('\n') });
  }

  return (
    <FormPage
      header="Share receipt"
      headerAction={{ title: 'Done', onPress: () => router.back() }}
      title="Share receipt."
      subtitle="Choose an app on your phone to share it."
      footer={<Button title="Share" color="blue" onPress={share} />}>
      <TransactionAmount
        label="PAYDOSE · DEMO RECEIPT"
        amount={amount}
        note={`Reference ${id}`}
        status={receiptStatus}
        card
      />
      <InfoBox title="Privacy" text="Only share details you're comfortable sharing." />
    </FormPage>
  );
}
