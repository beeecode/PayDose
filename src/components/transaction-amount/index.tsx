import { StyleSheet, Text, View } from 'react-native';

import { Chip, type ChipColor } from '@/components/chip';
import { toNaira } from '@/helpers/money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  label: string;
  amount: number;
  note: string;
  status: { title: string; color: ChipColor };
  // Puts it in a card.
  card?: boolean;
};

// The big amount at the top of a receipt, with its status.
export function TransactionAmount({ label, amount, note, status, card }: Props) {
  const styles = getStyles(useTheme());

  return (
    <View style={[styles.box, card ? styles.card : styles.line]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.amount} numberOfLines={1} adjustsFontSizeToFit>
        {toNaira(amount)}
      </Text>
      <Text style={styles.note}>{note}</Text>
      <Chip text={status.title} color={status.color} />
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      alignItems: 'center',
      paddingTop: 9,
      paddingBottom: 13,
    },
    line: {
      marginHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.cardBorder,
    },
    card: {
      paddingHorizontal: 16,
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
      marginTop: 3,
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 36,
      lineHeight: 44,
      letterSpacing: -0.975,
    },
    note: {
      marginTop: 15,
      marginBottom: 10,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
  });
