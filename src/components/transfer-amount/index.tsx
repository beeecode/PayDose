import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { toNaira } from '@/helpers/money';
import { useLatestWithdrawal } from '@/helpers/withdrawal';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  label: string;
  // Shown under a line.
  children?: ReactNode;
};

// A card with the amount and the ID of the latest withdrawal.
export function TransferAmount({ label, children }: Props) {
  const styles = getStyles(useTheme());
  const withdrawal = useLatestWithdrawal();
  if (!withdrawal) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.note}>{label}</Text>
      <Text style={styles.amount} numberOfLines={1} adjustsFontSizeToFit>
        {toNaira(withdrawal.amount)}
      </Text>
      <Text style={styles.note}>Demo transfer · {withdrawal.id}</Text>
      {children && <View style={styles.more}>{children}</View>}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 3,
      padding: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    amount: {
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 32,
      lineHeight: 45,
    },
    more: {
      gap: 5,
      marginTop: 2,
      paddingTop: 6,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },
  });
