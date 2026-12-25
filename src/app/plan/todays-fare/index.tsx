import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { getUnusedFareText } from '@/helpers/plan';
import { openWithdraw } from '@/helpers/withdrawal';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export default function TodaysFareScreen() {
  const styles = getStyles(useTheme());
  const money = useMoney();
  const { available, saved } = useAccount();
  const { todaysFare, returnUnused, weekly } = usePlan();
  const fareName = weekly ? "This week's fare" : "Today's fare";

  return (
    <FormPage
      header={fareName}
      title="Your fare is ready."
      subtitle={`${fareName} is in your wallet.`}
      footer={<Button title="Withdraw" color="blue" onPress={openWithdraw} />}>
      <View style={styles.fare}>
        <Text style={styles.label}>{fareName.toUpperCase()} · AVAILABLE</Text>
        <Text style={styles.amount}>{money(todaysFare)}</Text>
        <Text style={styles.note}>Already in your available balance</Text>
        <Chip text="Released" color="green" />
      </View>
      <InfoBox
        color="plain"
        title="Available balance"
        text={`${money(available)} available · ${money(saved)} saved`}
      />
      <InfoBox color="plain" title="Unused fare" text={getUnusedFareText(returnUnused, weekly)} />
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    fare: {
      alignItems: 'center',
      paddingTop: 4,
      paddingBottom: 7,
    },
    label: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
    amount: {
      marginTop: 7,
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 36,
      lineHeight: 44,
      letterSpacing: -0.9,
    },
    note: {
      marginTop: 19,
      marginBottom: 6,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 17,
    },
  });
