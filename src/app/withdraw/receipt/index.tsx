import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { DetailList } from '@/components/detail-list';
import { FormPage } from '@/components/form-page';
import { PillButton } from '@/components/pill-button';
import { TransactionAmount } from '@/components/transaction-amount';
import { TransactionSteps } from '@/components/transaction-steps';
import { useAccount } from '@/data/account';
import { useTransactions } from '@/data/transactions';
import { hideNumber } from '@/helpers/bank-account';
import { formatDateAndTime } from '@/helpers/dates';
import { openOnly } from '@/helpers/open-only';
import { getReceiptStatus } from '@/helpers/receipt-status';

// The page changes by itself when the status changes.
export default function WithdrawalReceiptScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { firstName, lastName } = useAccount();
  const withdrawal = useTransactions().find((item) => item.id === id);
  if (!withdrawal) return null;

  const { status, amount, date, bankAccount } = withdrawal;
  const receiptStatus = getReceiptStatus(status);
  const { title, color, message } = receiptStatus;

  return (
    <FormPage header="Transaction details" title={title} subtitle={message} footer={null}>
      <TransactionAmount
        label="TRANSACTION AMOUNT"
        amount={amount}
        note={`Reference ${id}`}
        status={receiptStatus}
      />
      {title === 'Pending' && <TransactionSteps />}
      <View style={styles.details}>
        <DetailList
          look="plain"
          details={[
            { label: 'Bank', value: bankAccount?.bankName ?? '' },
            { label: 'Recipient', value: `${firstName} ${lastName}` },
            { label: 'Account', value: hideNumber(bankAccount?.number ?? '') },
            { label: 'Date', value: formatDateAndTime(date) },
            { label: 'Status', value: title, color },
          ]}
        />
      </View>
      <View style={styles.buttons}>
        {status === 'sent' && (
          <PillButton
            title="Share receipt"
            color="blue"
            onPress={() =>
              router.push({ pathname: '/withdraw/share-receipt', params: { id } })
            }
          />
        )}
        <PillButton
          title="Back to wallet"
          color="blue"
          icon="wallet"
          onPress={() => openOnly('/wallet')}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  details: {
    gap: 8,
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
