import { StyleSheet, View } from 'react-native';

import { PlanMeanings } from '@/components/plan-meanings';
import { usePlan } from '@/data/plan';
import { getDayStatus } from '@/helpers/plan';
import { useTheme } from '@/hooks/use-theme';
import { getDayStyles } from '@/theme/day-styles';

// One mark for each travel day, and what each colour means.
// The small one, for Home, puts the meanings first.
export function PlanProgress({ small }: { small?: boolean }) {
  const dayStyles = getDayStyles(useTheme());
  const plan = usePlan();

  // Long plans need thinner spaces.
  const gap = plan.travelDays.length > 40 ? 1 : 2.5;

  return (
    <View style={small ? styles.smallBox : styles.box}>
      <View style={[styles.row, { gap }]}>
        {plan.travelDays.map((date, day) => (
          <View
            key={date.getTime()}
            style={[styles.day, small && styles.smallDay, dayStyles[getDayStatus(plan, day)]]}
          />
        ))}
      </View>
      <PlanMeanings small={small} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: 15,
  },
  smallBox: {
    flexDirection: 'column-reverse',
    gap: 6,
  },
  row: {
    flexDirection: 'row',
  },
  day: {
    flex: 1,
    height: 18,
    borderRadius: 4,
  },
  smallDay: {
    height: 8,
  },
});
