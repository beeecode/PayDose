import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { IconCard } from '@/components/icon-card';
import { PlanCard } from '@/components/plan-card';
import { TabPage } from '@/components/tab-page';
import { TabTitle } from '@/components/tab-title';
import { usePlan } from '@/data/plan';
import { openPlan } from '@/helpers/open-plan';
import { useTheme } from '@/hooks/use-theme';

// Plans for someone who has a running plan.
export function ActivePlans() {
  const theme = useTheme();
  const { name } = usePlan();

  return (
    <TabPage>
      <TabTitle label="MOVE WITH A PLAN" title="YOUR PLANS." />

      <View style={styles.content}>
        <Pressable accessibilityRole="button" onPress={openPlan}>
          <PlanCard label={`${name.toUpperCase()} / ACTIVE`} />
          <Image
            source={require('@/assets/icons/arrow-right.svg')}
            tintColor={theme.link}
            style={styles.arrow}
          />
        </Pressable>

        <IconCard
          icon="calendar"
          title="Travel calendar"
          note="See your travel days"
          color="plain"
          onPress={() => router.push('/plan/calendar')}
        />
        <IconCard
          icon="check"
          title="Completed plans"
          note="Past transport plans"
          color="plain"
          onPress={() => router.push('/plan/completed')}
        />
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    marginTop: 33,
  },
  arrow: {
    position: 'absolute',
    top: 41,
    right: 13,
    width: 20,
    height: 20,
  },
});
