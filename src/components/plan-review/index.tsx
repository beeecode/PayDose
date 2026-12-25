import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DetailList } from '@/components/detail-list';
import { Sheet } from '@/components/sheet';
import { useNewPlan } from '@/data/new-plan';
import { formatPlanDates, formatTime } from '@/helpers/dates';
import { toNaira } from '@/helpers/money';
import { getPlanTotals, getReleaseName, getUnusedFareText } from '@/helpers/plan';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  onClose: () => void;
  onNext: () => void;
};

// Shows the whole new plan before the user agrees to it.
export function PlanReview({ visible, onClose, onNext }: Props) {
  const styles = getStyles(useTheme());
  const plan = useNewPlan();

  // The dates are always chosen before this opens.
  if (!plan.start || !plan.payday) return null;

  const { dailyFare, travelDays, total, fee, toPay } = getPlanTotals(plan);

  return (
    <Sheet visible={visible} title="Review your plan" onClose={onClose}>
      <Text style={styles.subtitle}>Save money for your travel days.</Text>

      <View style={styles.total}>
        <Text style={styles.smallText}>Saved fare</Text>
        <Text style={styles.amount}>{toNaira(total)}</Text>
      </View>

      <DetailList
        details={[
          { label: 'Plan name', value: plan.name },
          { label: 'Daily fare', value: toNaira(dailyFare) },
          { label: 'Travel days', value: String(travelDays.length) },
          { label: 'Plan dates', value: formatPlanDates(plan.start, plan.payday) },
          { label: 'Fare release', value: getReleaseName(plan.weekly) },
          { label: 'Fare release time', value: formatTime(plan.releaseTime) },
          { label: 'PayDose fee (1.5%)', value: toNaira(fee) },
          { label: 'Total to pay', value: toNaira(toPay), important: true },
        ]}
      />

      <View style={styles.note}>
        <Text style={styles.smallText}>{getUnusedFareText(plan.returnUnused, plan.weekly)}</Text>
      </View>

      <Button title="Review savings rules" color="blue" small onPress={onNext} />
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    subtitle: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
    },
    total: {
      gap: 6,
      marginTop: 17,
      marginBottom: 6,
      padding: 14,
      borderRadius: 14,
      backgroundColor: theme.raised,
    },
    amount: {
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 24,
      lineHeight: 30,
    },
    note: {
      marginVertical: 20,
      padding: 12,
      borderRadius: 12,
      backgroundColor: theme.raised,
    },
    smallText: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
  });
