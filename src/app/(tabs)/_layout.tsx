import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TabButton } from '@/components/tab-button';
import { type Theme, useTheme } from '@/hooks/use-theme';

// Shows the open tab, with the tab bar floating above it.
export default function TabsLayout() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();

  // On iPhone the bar sits close to the line at the bottom of the screen.
  const bottom =
    Platform.OS === 'ios' ? Math.max(insets.bottom - 14, 12) : insets.bottom + 12;

  return (
    <Tabs>
      <TabSlot style={styles.page} />
      <TabList style={[styles.bar, { bottom }]}>
        <TabTrigger name="home" href="/home" asChild>
          <TabButton title="Home" icon="home" />
        </TabTrigger>
        <TabTrigger name="plans" href="/plans" asChild>
          <TabButton title="Plans" icon="plans" />
        </TabTrigger>
        <TabTrigger name="wallet" href="/wallet" asChild>
          <TabButton title="Wallet" icon="wallet" />
        </TabTrigger>
        <TabTrigger name="activity" href="/activity" asChild>
          <TabButton title="Activity" icon="activity" />
        </TabTrigger>
        <TabTrigger name="profile" href="/profile" asChild>
          <TabButton title="Profile" icon="profile" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    // Keeps the page as tall as the screen, so long pages can scroll.
    page: {
      flex: 1,
    },
    bar: {
      position: 'absolute',
      left: 12,
      right: 12,
      height: 67,
      paddingHorizontal: 5,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 33.5,
      backgroundColor: theme.surface,
    },
  });
