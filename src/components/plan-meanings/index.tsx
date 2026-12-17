import { StyleSheet, Text, View } from 'react-native';

import { usePlan } from '@/data/plan';
import { type DayStatus, getPlanDays } from '@/helpers/plan';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { getDayStyles } from '@/theme/day-styles';
import { fonts } from '@/theme/fonts';

// What each colour means, with the number of days. "Skipped" shows only when needed.
export function PlanMeanings({ small }: { small?: boolean }) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const dayStyles = getDayStyles(theme);
  const days = getPlanDays(usePlan());

  const statuses: DayStatus[] = ['past', 'ready', 'saved'];
  if (days.skipped > 0) statuses.push('skipped');

  return (
    <View style={styles.row}>
      {statuses.map((status) => (
        <View key={status} style={styles.meaning}>
          <View style={[styles.square, dayStyles[status]]} />
          <Text style={[styles.text, small && styles.smallText]}>
            {days[status]} {status}
          </Text>
        </View>
      ))}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
    },
    meaning: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    square: {
      width: 9,
      height: 9,
      borderRadius: 3,
    },
    text: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
    smallText: {
      fontSize: 10,
      lineHeight: 13,
    },
  });
