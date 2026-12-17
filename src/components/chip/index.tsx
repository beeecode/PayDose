import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export type ChipColor = 'blue' | 'green' | 'orange' | 'red';

// The colours of each status.
export const getChipLooks = (theme: Theme) => ({
  blue: { background: theme.tint, text: theme.link },
  green: { background: theme.successTint, text: theme.success },
  orange: { background: theme.warm, text: theme.warmText },
  red: { background: theme.errorPanel, text: theme.error },
});

// A small label that shows a status.
export function Chip({ text, color }: { text: string; color: ChipColor }) {
  const look = getChipLooks(useTheme())[color];

  return (
    <View style={[styles.chip, { backgroundColor: look.background }]}>
      <Text style={[styles.text, { color: look.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    minWidth: 102,
    minHeight: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  text: {
    fontFamily: fonts.label,
    fontSize: 11,
    lineHeight: 15,
  },
});
