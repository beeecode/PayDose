import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BalanceCard } from '@/components/balance-card';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { PlanProgress } from '@/components/plan-progress';
import { WithdrawalsChart } from '@/components/withdrawals-chart';
import { useAccount } from '@/data/account';
import { getNow } from '@/data/demo-day';
import { usePlan } from '@/data/plan';
import { useTransactions } from '@/data/transactions';
import { formatMonth } from '@/helpers/dates';
import { getPlanDays } from '@/helpers/plan';
import { inMonth } from '@/helpers/transactions';
import { useMoney } from '@/hooks/use-money';

export default function TransportSummaryScreen() {
  const { saved } = useAccount();
  const plan = usePlan();
  const money = useMoney();

  const month = formatMonth(getNow());
  const withdrawals = inMonth(useTransactions(), month).filter(({ status }) => status === 'sent');

  return (
    <FormPage
      header="Transport summary"
      headerAction={{
        title: 'Breakdown',
        onPress: () => router.push('/transport-summary/breakdown'),
      }}
      title="Your monthly summary"
      subtitle={plan.active ? `${month} · ${plan.name}` : month}
      footer={null}>
      {plan.active ? (
        <BalanceCard
          label="TRAVEL DAYS LEFT"
          amount={`${getPlanDays(plan).saved} / ${plan.travelDays.length}`}
          note={`${money(saved)} still saved`}>
          <View style={styles.progress}>
            <PlanProgress />
          </View>
        </BalanceCard>
      ) : (
        <InfoBox
          color="plain"
          title="No plan is running"
          text="Start a transport plan to see your travel days here."
        />
      )}

      {withdrawals.length > 0 ? (
        <WithdrawalsChart month={month} withdrawals={withdrawals} />
      ) : (
        <InfoBox
          color="plain"
          title="No withdrawals this month"
          text="A bar appears here for each day you withdraw."
        />
      )}

      {plan.active && (
        <IconCard
          icon="calendar"
          title="Travel calendar"
          note="See all travel days"
          color="plain"
          onPress={() => router.push('/plan/calendar')}
        />
      )}
    </FormPage>
  );
}

const styles = StyleSheet.create({
  progress: {
    marginTop: 21,
  },
});
