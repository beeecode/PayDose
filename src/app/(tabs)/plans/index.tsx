import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ActivePlans } from '@/components/active-plans';
import { Button } from '@/components/button';
import { IconCard } from '@/components/icon-card';
import { PageTitle } from '@/components/page-title';
import { TabPage } from '@/components/tab-page';
import { useFinishedPlans } from '@/data/finished-plans';
import { usePlan } from '@/data/plan';

// Without a running plan, this explains how PayDose works.
export default function PlansScreen() {
  const { active } = usePlan();
  const finishedPlans = useFinishedPlans();

  if (active) return <ActivePlans />;

  return (
    <TabPage header="How PayDose works">
      <View style={styles.content}>
        <PageTitle
          title="Your fare, sorted."
          subtitle="Set aside transport money for the days ahead."
        />
        <IconCard
          icon="calendar"
          title="Plan your commute"
          note="Choose your fare and travel days"
          color="plain"
        />
        <IconCard
          icon="lock"
          title="Protect your fare"
          note="Keep future fare safe under your plan rules"
          color="plain"
        />
        <IconCard
          icon="wallet"
          title="Receive your daily fare"
          note="Get your fare in your wallet on travel days"
          color="plain"
        />
        <Button
          title="Create my plan"
          color="blue"
          small
          onPress={() => router.push('/create-plan/name')}
        />
        {finishedPlans.length > 0 && (
          <IconCard
            icon="check"
            title="Completed plans"
            note="Past transport plans"
            color="plain"
            onPress={() => router.push('/plan/completed')}
          />
        )}
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    marginTop: 30,
  },
});
