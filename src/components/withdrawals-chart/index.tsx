import { StyleSheet, Text, View } from 'react-native';

import type { Transaction } from '@/data/transactions';
import { formatDayAndMonth } from '@/helpers/dates';
import { addAmounts } from '@/helpers/transactions';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Only this many bars fit in the card.
const MOST_BARS = 7;
const TALLEST_BAR = 56;

type Props = {
  // For example, January 2027.
  month: string;
  withdrawals: Transaction[];
};

// Adds up the withdrawals of each day. The oldest day is first.
function getDays(withdrawals: Transaction[]) {
  const dates = [...new Set(withdrawals.map(({ date }) => date.getDate()))];
  return dates
    .sort((a, b) => a - b)
    .map((number) => {
      const items = withdrawals.filter(({ date }) => date.getDate() === number);
      return { number, date: items[0].date, total: addAmounts(items) };
    });
}

// One bar for each day with a withdrawal. A taller bar means more money.
export function WithdrawalsChart({ month, withdrawals }: Props) {
  const styles = getStyles(useTheme());
  const money = useMoney();

  const days = getDays(withdrawals);
  const bars = days.slice(-MOST_BARS);
  const most = Math.max(...bars.map(({ total }) => total));
  const count = withdrawals.length;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Withdrawals · {money(addAmounts(withdrawals))}</Text>
      <Text style={styles.note}>
        {count} confirmed withdrawal{count === 1 ? '' : 's'} · Tallest bar {money(most)}
      </Text>

      <View style={styles.bars}>
        {bars.map(({ number, date, total }) => (
          <View
            key={number}
            accessible
            accessibilityLabel={`${formatDayAndMonth(date)}, ${money(total)}`}
            style={styles.day}>
            <View style={styles.track}>
              <View style={[styles.bar, { height: (total / most) * TALLEST_BAR }]} />
            </View>
            <Text style={styles.date}>{number}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.small}>
        {month} dates
        {days.length > MOST_BARS && ` · Latest ${MOST_BARS} days shown`}
      </Text>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      paddingVertical: 11,
      paddingHorizontal: 13,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 20,
      backgroundColor: theme.raised,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 15,
      lineHeight: 18,
    },
    note: {
      marginTop: 7,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
    bars: {
      flexDirection: 'row',
      gap: 14,
      marginTop: 14,
    },
    day: {
      flex: 1,
      maxWidth: 32,
      gap: 8,
    },
    track: {
      height: 62,
      justifyContent: 'flex-end',
      borderRadius: 5,
      backgroundColor: theme.emptyBar,
    },
    bar: {
      minHeight: 4,
      borderRadius: 5,
      backgroundColor: theme.link,
    },
    date: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
      textAlign: 'center',
    },
    small: {
      marginTop: 6,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 11,
      lineHeight: 14,
    },
  });
