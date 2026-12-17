import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActivityTabs } from '@/components/activity-tabs';
import { EmptyState } from '@/components/empty-state';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { SearchAndFilter } from '@/components/search-and-filter';
import { TabPage } from '@/components/tab-page';
import { TabTitle } from '@/components/tab-title';
import { TextLink } from '@/components/text-link';
import { TransactionCard } from '@/components/transaction-card';
import {
  type ActivityTab,
  resetActivityFilter,
  updateActivityFilter,
  useActivityFilter,
} from '@/data/activity-filter';
import { type Transaction, useTransactions } from '@/data/transactions';
import { formatMonth } from '@/helpers/dates';
import { getMonths, getTransactionInfo, inMonth } from '@/helpers/transactions';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

const tabHeadings = {
  in: 'MONEY ADDED FROM YOUR BANK',
  out: 'WITHDRAWALS TO YOUR BANK',
  moves: 'WALLET ↔ SAVED FARE · NOT NEW MONEY',
};

// "All" has a heading for each month. The other tabs have one heading.
function getGroups(transactions: Transaction[], tab: ActivityTab) {
  if (tab !== 'all') {
    const items = transactions.filter(({ kind }) => getTransactionInfo(kind).tab === tab);
    return [{ heading: tabHeadings[tab], items }];
  }

  return getMonths(transactions).map((month) => ({
    heading: `${month.toUpperCase()} · DEMO RECORDS`,
    items: transactions.filter(({ date }) => formatMonth(date) === month),
  }));
}

export default function ActivityScreen() {
  const styles = getStyles(useTheme());
  const transactions = useTransactions();
  const { tab, month } = useActivityFilter();

  if (transactions.length === 0) {
    return (
      <TabPage header="Activity">
        <View style={styles.empty}>
          <EmptyState
            icon="activity"
            title="No transactions yet"
            message="Your transactions will appear here when you move money."
          />
        </View>
      </TabPage>
    );
  }

  return (
    <TabPage>
      <TabTitle label="EVERY NAIRA HAS A STORY" title="YOUR ACTIVITY." />

      <View style={styles.content}>
        <SearchAndFilter />
        <ActivityTabs chosen={tab} onChoose={(newTab) => updateActivityFilter({ tab: newTab })} />

        {month !== '' && (
          <View style={styles.filter}>
            <Text style={styles.filterText}>Showing {month} only</Text>
            <TextLink title="Clear filter" onPress={resetActivityFilter} />
          </View>
        )}

        {tab === 'all' && month === '' && (
          <IconCard
            icon="activity"
            title="Transport summary"
            note="See your month at a glance"
            color="plain"
            onPress={() => router.push('/transport-summary')}
          />
        )}

        {getGroups(inMonth(transactions, month), tab).map(({ heading, items }) => (
          <View key={heading} style={styles.group}>
            <Text style={styles.heading}>{heading}</Text>
            {items.map((item) => (
              <TransactionCard key={item.id} transaction={item} />
            ))}
            {items.length === 0 && (
              <InfoBox
                color="plain"
                title="Nothing here yet"
                text={
                  month === ''
                    ? 'Your transactions will appear here when you move money.'
                    : `No transactions of this kind in ${month}.`
                }
              />
            )}
          </View>
        ))}
      </View>
    </TabPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      gap: 12,
      marginTop: 26,
    },
    filter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      paddingVertical: 6,
    },
    filterText: {
      flexShrink: 1,
      color: theme.text,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
    },
    group: {
      gap: 12,
      marginTop: 4,
    },
    heading: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
    empty: {
      marginTop: 106,
    },
  });
