import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ActiveHome } from '@/components/active-home';
import { BalanceCard } from '@/components/balance-card';
import { DemoMenuButton } from '@/components/demo-menu-button';
import { IconCard } from '@/components/icon-card';
import { TabPage } from '@/components/tab-page';
import { TabTitle } from '@/components/tab-title';
import { WavingHand } from '@/components/waving-hand';
import { useAccount } from '@/data/account';
import { useNotifications } from '@/data/notifications';
import { usePlan } from '@/data/plan';
import { openAddMoney } from '@/helpers/open-add-money';

// The design depends on whether the user has a running plan.
export default function HomeScreen() {
  const { firstName, depositReady, available } = useAccount();
  const { active } = usePlan();
  const notifications = useNotifications();
  const newCount = notifications.filter(({ read }) => !read).length;

  if (active) return <ActiveHome />;

  return (
    <TabPage>
      <DemoMenuButton>
        <TabTitle label={`HEY, ${firstName.toUpperCase()}!`} title="LET'S MOVE.">
          <WavingHand />
        </TabTitle>
      </DemoMenuButton>

      <View style={styles.cards}>
        <BalanceCard
          label="AVAILABLE BALANCE"
          amount={available}
          note="No active transport plan"
        />
        {available > 0 ? (
          <IconCard
            icon="lock"
            title="Create your transport plan"
            note="Protect your fare for the days ahead"
            color="warm"
            onPress={() => router.push('/create-plan/name')}
          />
        ) : (
          <IconCard
            icon="wallet"
            title="Add money"
            note={
              depositReady ? 'Fund your first transport plan' : 'Set up your deposit account first'
            }
            color="warm"
            onPress={openAddMoney}
          />
        )}
        <IconCard
          icon="calendar"
          title="Explore your transport plan"
          note="See how daily fare works"
          color="plain"
          onPress={() => router.navigate('/plans')}
        />
        {notifications.length > 0 && (
          <IconCard
            icon="bell"
            title="Notifications"
            note={newCount > 0 ? `${newCount} new` : 'All caught up'}
            color="plain"
            onPress={() => router.push('/notifications')}
          />
        )}
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  cards: {
    gap: 16,
    marginTop: 33,
  },
});
