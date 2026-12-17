import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { Sheet } from '@/components/sheet';
import {
  type ActivityTab,
  resetActivityFilter,
  updateActivityFilter,
  useActivityFilter,
} from '@/data/activity-filter';
import { useTransactions } from '@/data/transactions';
import { getMonths } from '@/helpers/transactions';

const ALL_MONTHS = 'All months';

export default function FilterActivityScreen() {
  const { tab, month } = useActivityFilter();
  const months = getMonths(useTransactions());
  const [choosingMonth, setChoosingMonth] = useState(false);

  function chooseMonth(newMonth: string) {
    updateActivityFilter({ month: newMonth === ALL_MONTHS ? '' : newMonth });
    setChoosingMonth(false);
  }

  function chooseTab(newTab: ActivityTab) {
    updateActivityFilter({ tab: newTab });
    router.back();
  }

  function clear() {
    resetActivityFilter();
    router.back();
  }

  return (
    <>
      <FormPage
        header="Filter activity"
        title="Find what matters."
        subtitle="Choose a month, then what you want to see."
        footer={<Button title="Clear filters" color="blue" onPress={clear} />}>
        <IconCard
          icon="calendar"
          title="Month"
          note={month || ALL_MONTHS}
          color="tint"
          onPress={() => setChoosingMonth(true)}
        />
        <IconCard
          icon="activity"
          title="All transactions"
          note="Include moves between balances"
          color={tab === 'all' ? 'chosen' : 'plain'}
          onPress={() => chooseTab('all')}
        />
        <IconCard
          icon="clock"
          title="Pending, failed or returned"
          note="Withdrawals to check"
          color="plain"
          onPress={() => router.push('/transfer-status')}
        />
        <IconCard
          icon="plus"
          title="Money in only"
          note="Deposits from your bank"
          color={tab === 'in' ? 'chosen' : 'plain'}
          onPress={() => chooseTab('in')}
        />
        <IconCard
          icon="send"
          title="Money out only"
          note="Withdrawals to your bank"
          color={tab === 'out' ? 'chosen' : 'plain'}
          onPress={() => chooseTab('out')}
        />
      </FormPage>

      <Sheet
        visible={choosingMonth}
        title="Choose a month"
        onClose={() => setChoosingMonth(false)}>
        <View style={styles.months}>
          {[ALL_MONTHS, ...months].map((name) => {
            const chosen = name === (month || ALL_MONTHS);
            return (
              <IconCard
                key={name}
                icon="calendar"
                title={name}
                color={chosen ? 'chosen' : 'plain'}
                end={chosen ? 'tick' : 'none'}
                onPress={() => chooseMonth(name)}
              />
            );
          })}
        </View>
      </Sheet>
    </>
  );
}

const styles = StyleSheet.create({
  months: {
    gap: 10,
  },
});
