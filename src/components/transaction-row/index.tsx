import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  note: string;
  amount: string;
  onPress: () => void;
};

// One line in a list of transactions.
export function TransactionRow({ title, note, amount, onPress }: Props) {
  const styles = getStyles(useTheme());

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.row}>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.note}>{note}</Text>
      </View>
      <Text style={styles.amount}>{amount}</Text>
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 10,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.softBorder,
    },
    text: {
      flex: 1,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 17,
    },
    note: {
      marginTop: 5,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
    amount: {
      color: theme.link,
      fontFamily: fonts.number,
      fontSize: 17,
      lineHeight: 20,
      letterSpacing: -0.6,
    },
  });
