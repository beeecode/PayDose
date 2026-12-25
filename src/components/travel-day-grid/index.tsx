import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PlanMeanings } from '@/components/plan-meanings';
import { usePlan } from '@/data/plan';
import { formatDayName, formatMonth } from '@/helpers/dates';
import { getDayStatus } from '@/helpers/plan';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { getDayStyles } from '@/theme/day-styles';
import { fonts } from '@/theme/fonts';

// Every travel day of the running plan, under its month. Only days not yet released can be chosen.
export function TravelDayGrid({ onChoose }: { onChoose: (day: number) => void }) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const dayStyles = getDayStyles(theme);
  const plan = usePlan();
  const days = plan.travelDays.map((date, day) => ({
    date,
    day,
    month: formatMonth(date),
    status: getDayStatus(plan, day),
  }));
  const months = [...new Set(days.map(({ month }) => month))];

  return (
    <View style={styles.card}>
      {months.map((month) => (
        <View key={month}>
          <Text style={styles.month}>{month}</Text>
          <View style={styles.days}>
            {days
              .filter((item) => item.month === month)
              .map(({ date, day, status }) => (
                <View key={day} style={styles.space}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${formatDayName(date)}, ${status}`}
                    disabled={day <= plan.lastReleasedDay}
                    onPress={() => onChoose(day)}
                    style={({ pressed }) => [
                      styles.day,
                      dayStyles[status],
                      pressed && styles.pressed,
                    ]}>
                    <Text style={[styles.number, styles[status]]} maxFontSizeMultiplier={1.2}>
                      {date.getDate()}
                    </Text>
                    <Text
                      style={[styles.label, styles[status]]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      maxFontSizeMultiplier={1.2}>
                      {status}
                    </Text>
                  </Pressable>
                </View>
              ))}
          </View>
        </View>
      ))}

      <View style={styles.meanings}>
        <PlanMeanings />
      </View>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 10,
      paddingTop: 11,
      paddingBottom: 18,
      paddingHorizontal: 5,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 20,
      backgroundColor: theme.raised,
    },
    month: {
      marginBottom: 4,
      paddingHorizontal: 4,
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 17,
    },
    days: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    // Six days in a row.
    space: {
      width: '16.66%',
      paddingVertical: 3.5,
      paddingHorizontal: 4,
    },
    day: {
      minHeight: 42,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 9,
    },
    pressed: {
      opacity: 0.7,
    },
    number: {
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 17,
    },
    label: {
      fontFamily: fonts.body,
      fontSize: 10,
      lineHeight: 13,
      textTransform: 'capitalize',
    },
    // The text colour for each status.
    past: {
      color: theme.text,
    },
    ready: {
      color: theme.onAccent,
    },
    saved: {
      color: theme.background,
    },
    skipped: {
      color: theme.muted,
    },
    meanings: {
      marginTop: 4,
      paddingHorizontal: 4,
    },
  });
