import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/chip';
import { toNaira } from '@/helpers/money';
import { useCountingNumber } from '@/hooks/use-counting-number';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  label: string;
  // A text is shown as it is.
  amount: number | string;
  note: string;
  chip?: string;
  // Shows dots when the user hides amounts.
  canHide?: boolean;
  children?: ReactNode;
};

// A card with a big amount of money, or another big number.
export function BalanceCard({ label, amount, note, chip, canHide, children }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const money = useMoney();
  // A number counts to its new value when it changes.
  const counted = useCountingNumber(typeof amount === 'number' ? amount : 0);

  function getText() {
    if (typeof amount === 'string') return amount;
    if (canHide) return money(counted);
    return counted === 0 ? '₦0.00' : toNaira(counted);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.amount}>{getText()}</Text>
      <Text style={styles.note}>{note}</Text>
      {children}
      {chip && (
        <View style={styles.chip}>
          <Chip text={chip} color="blue" />
        </View>
      )}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      minHeight: 142,
      paddingVertical: 11,
      paddingHorizontal: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 20,
      backgroundColor: theme.surface,
    },
    label: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
    amount: {
      marginTop: 5,
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 32,
      lineHeight: 40,
      letterSpacing: -0.9,
      fontVariant: ['tabular-nums'],
    },
    note: {
      marginTop: 15,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
    chip: {
      position: 'absolute',
      top: 11,
      right: 15,
    },
  });
