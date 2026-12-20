import { StyleSheet, Text, View } from 'react-native';

import { BalanceCard } from '@/components/balance-card';
import { DetailList } from '@/components/detail-list';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { useAccount } from '@/data/account';
import { useTransactions } from '@/data/transactions';
import { getPercent } from '@/helpers/money';
import { addAmounts } from '@/helpers/transactions';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export default function BalanceBreakdownScreen() {
  const styles = getStyles(useTheme());
  const { available, saved } = useAccount();
  const transactions = useTransactions();
  const money = useMoney();

  const total = available + saved;
  const availablePart = getPercent(available, total);

  const deposits = transactions.filter(({ kind }) => kind === 'deposit');
  const fees = addAmounts(transactions.filter(({ kind }) => kind === 'fee'));
  const sent = transactions.filter(({ status }) => status === 'sent');
  // This money has left the wallet, but the bank has not confirmed it.
  const waiting = addAmounts(
    transactions.filter(({ status }) => status && status !== 'sent' && status !== 'returned'),
  );

  return (
    <FormPage
      header="Transport summary"
      title="Your balances"
      subtitle="What came in, what went out and what is left."
      footer={null}>
      <BalanceCard
        label="TOTAL WALLET BALANCE"
        amount={total}
        note={`Available ${money(available)} · Saved ${money(saved)}`}
        canHide>
        <View style={styles.bar}>
          <View style={[styles.availableBar, { width: `${availablePart}%` }]} />
          <View style={styles.savedBar} />
        </View>
        {total > 0 && (
          <Text style={styles.barNote}>
            {availablePart}% available · {100 - availablePart}% saved
          </Text>
        )}
      </BalanceCard>

      <View style={styles.details}>
        <DetailList
          look="boxes"
          details={[
            { label: 'Bank deposits', value: `+${money(addAmounts(deposits))}` },
            { label: 'Confirmed withdrawals', value: `−${money(addAmounts(sent))}` },
            ...(waiting > 0
              ? [{ label: 'Withdrawals in progress', value: `−${money(waiting)}` }]
              : []),
            ...(fees > 0 ? [{ label: 'PayDose fees', value: `−${money(fees)}` }] : []),
            { label: 'Saved fare', value: money(saved) },
            { label: 'Available balance', value: money(available) },
          ]}
        />
      </View>

      <InfoBox
        title="How your balance works"
        text="Moving money between balances doesn't change your total. Withdrawals don't prove you paid for transport."
      />
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    bar: {
      height: 10,
      flexDirection: 'row',
      overflow: 'hidden',
      marginTop: 14,
      borderRadius: 5,
      backgroundColor: theme.emptyBar,
    },
    availableBar: {
      backgroundColor: theme.accent,
    },
    savedBar: {
      flex: 1,
      backgroundColor: theme.link,
    },
    barNote: {
      marginTop: 6,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 11,
      lineHeight: 14,
    },
    details: {
      gap: 8,
    },
  });
