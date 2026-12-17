import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Sheet } from '@/components/sheet';
import { updatePlan, usePlan } from '@/data/plan';
import { formatDayAndMonth, formatDayName } from '@/helpers/dates';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  // The place of the day in travelDays.
  day: number;
  onClose: () => void;
};

// Asks before skipping a future day, or before using a skipped day again.
export function SkipDaySheet({ day, onClose }: Props) {
  const styles = getStyles(useTheme());
  const money = useMoney();
  const { travelDays, skipped, dailyFare, payday } = usePlan();
  const isSkipped = skipped.includes(day);
  const fare = money(dailyFare);

  function changeDay() {
    updatePlan({
      skipped: isSkipped ? skipped.filter((other) => other !== day) : [...skipped, day],
    });
    onClose();
  }

  return (
    <Sheet visible title={formatDayName(travelDays[day])} onClose={onClose}>
      <Text style={styles.text}>
        {isSkipped
          ? `You skipped this day. Use it again to receive ${fare} on this day.`
          : `If you skip this day, its ${fare} stays saved. ` +
            `It becomes available on ${formatDayAndMonth(payday)}, after your plan ends.`}
      </Text>
      <View style={styles.buttons}>
        <Button
          title={isSkipped ? 'Use this day again' : 'Skip this day'}
          color="blue"
          small
          onPress={changeDay}
        />
        <Button
          title={isSkipped ? 'Keep it skipped' : 'Keep this day'}
          color="pale"
          small
          onPress={onClose}
        />
      </View>
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    text: {
      marginTop: 6,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 14,
      lineHeight: 21,
    },
    buttons: {
      gap: 10,
      marginTop: 20,
    },
  });
