import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BalanceCard } from '@/components/balance-card';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { NotificationsSheet } from '@/components/notifications-sheet';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import {
  countDays,
  findNextDay,
  getNextRelease,
  getRelease,
  getUnusedFareText,
} from '@/helpers/plan';
import { useMoney } from '@/hooks/use-money';
import { colors } from '@/theme/colors';

// A new plan, before its first fare release.
export default function PlanStartedScreen() {
  const plan = usePlan();
  const { saved } = useAccount();
  const money = useMoney();

  return (
    <FormPage
      header={plan.name}
      headerAction={{ title: 'Top up', onPress: () => router.push('/plan/top-up') }}
      title="Your plan is ready."
      subtitle="Demo plan before the first fare release."
      footer={null}>
      <BalanceCard
        label="SAVED FARE"
        amount={saved}
        note={countDays(plan.travelDays.length, 'travel day')}
        canHide>
        <View style={styles.bar} />
      </BalanceCard>
      <InfoBox
        title="Next fare release"
        text={`${getNextRelease(plan)} · ${money(getRelease(plan, findNextDay(plan)).amount)}`}
      />
      <InfoBox
        color="warm"
        title="Unused fare"
        text={getUnusedFareText(plan.returnUnused, plan.weekly)}
      />
      <NotificationsSheet />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 9,
    marginTop: 14,
    borderRadius: 4.5,
    backgroundColor: colors.brand.blue,
  },
});
