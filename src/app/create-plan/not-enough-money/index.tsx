import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProblemPage } from '@/components/problem-page';
import { useAccount } from '@/data/account';
import { getNewPlan, updateNewPlan } from '@/data/new-plan';
import { toNaira } from '@/helpers/money';
import { openAddMoney } from '@/helpers/open-add-money';
import { getPlanTotals } from '@/helpers/plan';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export default function NotEnoughMoneyScreen() {
  const styles = getStyles(useTheme());
  const { available } = useAccount();
  const { total, fee, toPay } = getPlanTotals(getNewPlan());
  const needed = toNaira(toPay - available);

  function addMoney() {
    updateNewPlan({ waitingForMoney: true });
    openAddMoney();
  }

  return (
    <ProblemPage
      header="Not enough money"
      icon="wallet"
      title={`You need ${needed} more`}
      message="Save the full fare and the fee to start your plan.">
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Available balance</Text>
          <Text style={styles.value}>{toNaira(available)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Fare needed</Text>
          <Text style={styles.value}>{toNaira(total)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>PayDose fee (1.5%)</Text>
          <Text style={styles.value}>{toNaira(fee)}</Text>
        </View>
        <View style={styles.line} />
        <Text style={styles.label}>Still needed</Text>
        <Text style={styles.needed}>{needed}</Text>
      </View>

      <InfoBox
        color="warm"
        title="No fare saved yet"
        text="Add money or lower your daily fare. We'll keep your plan answers."
      />
      <Button title="Add money" color="blue" small onPress={addMoney} />
      <Button
        title="Adjust daily fare"
        color="pale"
        small
        onPress={() => router.dismissTo('/create-plan/daily-fare')}
      />
    </ProblemPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 8,
      padding: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 18,
      backgroundColor: theme.surface,
    },
    row: {
      minHeight: 28,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    line: {
      height: 1,
      backgroundColor: theme.cardBorder,
    },
    label: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
    value: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 20,
    },
    needed: {
      color: theme.warmText,
      fontFamily: fonts.number,
      fontSize: 32,
      lineHeight: 45,
    },
  });
