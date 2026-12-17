import type { ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PageHeader } from '@/components/page-header';
import { TabStatusBar } from '@/components/tab-status-bar';
import { useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';

type Props = {
  header?: string;
  children: ReactNode;
};

// The layout shared by the five tab screens. Home has no header.
export function TabPage({ header, children }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={{
        paddingTop: insets.top + (header ? 3 : 9),
        paddingHorizontal: 20,
        // Leaves room for the tab bar.
        paddingBottom: insets.bottom + 100,
      }}
      alwaysBounceVertical={false}>
      <TabStatusBar style={theme === colors.dark ? 'light' : 'dark'} />
      {header && <PageHeader>{header}</PageHeader>}
      {children}
    </ScrollView>
  );
}
