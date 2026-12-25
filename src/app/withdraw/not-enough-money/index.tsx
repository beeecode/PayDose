import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BalanceCard } from '@/components/balance-card';
import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { toNaira } from '@/helpers/money';
import { openOnly } from '@/helpers/open-only';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export default function NotEnoughAvailableMoneyScreen() {
  const styles = getStyles(useTheme());
  const { available, saved } = useAccount();
  const { active, todaysFare, weekly } = usePlan();

  return (
    <FormPage
      header="Available funds"
      step={1}
      steps={4}
      title="Not enough available money"
      subtitle="Withdraw only from your available balance."
      footer={null}>
      <BalanceCard
        label="AVAILABLE BALANCE"
        amount={available}
        note={
          todaysFare > 0
            ? `Includes ${weekly ? "this week's" : "today's"} ${toNaira(todaysFare)} fare.`
            : 'The most you can withdraw now.'
        }>
        {active && (
          <View style={styles.saved}>
            <View style={styles.row}>
              <Text style={styles.label}>Saved fare (locked)</Text>
              <Text style={styles.amount}>{toNaira(saved)}</Text>
            </View>
            <Text style={styles.note}>Future fare unlocks on schedule.</Text>
          </View>
        )}
      </BalanceCard>

      <View style={styles.buttons}>
        {active && (
          <Button
            title="Read fare rules"
            color="pale"
            small
            onPress={() => router.push('/plan/rules')}
          />
        )}
        <Button title="Edit amount" color="blue" small onPress={() => router.back()} />
        <Button title="Back to wallet" color="pale" small onPress={() => openOnly('/wallet')} />
      </View>
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    saved: {
      gap: 6,
      marginTop: 10,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    label: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
    amount: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 20,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    buttons: {
      gap: 12,
    },
  });
