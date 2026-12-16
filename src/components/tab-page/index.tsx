import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';

// The layout shared by the five tab screens.
export function TabPage({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={{
        paddingTop: insets.top + 9,
        paddingHorizontal: 20,
        // Leaves room for the tab bar.
        paddingBottom: insets.bottom + 100,
      }}
      alwaysBounceVertical={false}>
      <StatusBar style="auto" />
      {children}
    </ScrollView>
  );
}
