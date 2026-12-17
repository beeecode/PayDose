import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { DetailList } from '@/components/detail-list';
import { FormPage } from '@/components/form-page';
import { TransactionAmount } from '@/components/transaction-amount';
import { getTransactions } from '@/data/transactions';
import { formatDateAndTime } from '@/helpers/dates';
import { getTransactionDetails } from '@/helpers/transactions';

// For every transaction except a withdrawal, which has its own receipt.
export default function TransactionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const transaction = getTransactions().find((item) => item.id === id);
  if (!transaction || transaction.kind === 'withdrawal') return null;

  const { kind, amount, date } = transaction;
  const { title, message, status, type, from, to } = getTransactionDetails(kind);

  return (
    <FormPage header="Transaction details" title={title} subtitle={message} footer={null}>
      <TransactionAmount
        label="TRANSACTION AMOUNT"
        amount={amount}
        note={`${formatDateAndTime(date)} · Demo`}
        status={status}
      />
      <View style={styles.details}>
        <DetailList
          look="plain"
          details={[
            { label: 'Type', value: type },
            ...(from ? [{ label: 'From', value: from }] : []),
            { label: 'To', value: to },
            { label: 'Reference', value: id },
            { label: 'Status', value: status.title, color: status.color },
          ]}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  details: {
    gap: 8,
  },
});
