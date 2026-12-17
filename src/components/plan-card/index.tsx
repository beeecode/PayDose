import { StyleSheet, Text } from 'react-native';

import { BalanceCard } from '@/components/balance-card';
import { PlanProgress } from '@/components/plan-progress';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { countDays, getPlanDays } from '@/helpers/plan';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// The saved fare and the progress of the running plan.
export function PlanCard({ label }: { label: string }) {
  const styles = getStyles(useTheme());
  const { saved } = useAccount();
  const daysLeft = getPlanDays(usePlan()).saved;

  return (
    <BalanceCard
      label={label}
      amount={saved}
      note={`${countDays(daysLeft, 'travel day')} left`}
      canHide>
      <Text style={styles.label}>Your plan progress</Text>
      <PlanProgress />
    </BalanceCard>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    label: {
      marginTop: 18,
      marginBottom: 11,
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 17,
    },
  });
