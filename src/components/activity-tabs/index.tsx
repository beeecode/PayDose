import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ActivityTab } from '@/data/activity-filter';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

const tabs: { name: ActivityTab; title: string }[] = [
  { name: 'all', title: 'All' },
  { name: 'in', title: 'Money in' },
  { name: 'out', title: 'Money out' },
  { name: 'moves', title: 'Moves' },
];

type Props = {
  chosen: ActivityTab;
  onChoose: (tab: ActivityTab) => void;
};

// Chooses which transactions to show.
export function ActivityTabs({ chosen, onChoose }: Props) {
  const styles = getStyles(useTheme());

  return (
    <View style={styles.row}>
      {tabs.map(({ name, title }) => (
        <Pressable
          key={name}
          accessibilityRole="button"
          accessibilityState={{ selected: name === chosen }}
          onPress={() => onChoose(name)}
          style={[styles.tab, name === chosen && styles.chosen]}>
          <Text
            style={[styles.text, name === chosen && styles.chosenText]}
            numberOfLines={1}
            maxFontSizeMultiplier={1.2}>
            {title}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 6,
    },
    tab: {
      flexGrow: 1,
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 8,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 18,
      backgroundColor: theme.surface,
    },
    chosen: {
      borderColor: theme.primary,
      backgroundColor: theme.primary,
    },
    text: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    chosenText: {
      color: theme.onPrimary,
    },
  });
