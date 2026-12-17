import { StyleSheet, Text, View } from 'react-native';

import { type ChipColor, getChipLooks } from '@/components/chip';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export type Detail = {
  label: string;
  value: string;
  important?: boolean;
  // Gives the value the colour of a status.
  color?: ChipColor;
};

type Props = {
  details: Detail[];
  // Lines puts a line under each row, and boxes puts a border around it.
  look?: 'lines' | 'plain' | 'boxes';
};

// Rows with a label on the left and a value on the right.
export function DetailList({ details, look = 'lines' }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const chipLooks = getChipLooks(theme);

  return details.map(({ label, value, important, color }) => (
    <View key={label} style={[styles.row, styles[look]]}>
      <Text style={[styles.label, important && styles.importantLabel]}>{label}</Text>
      <Text
        style={[
          styles.value,
          important && styles.importantValue,
          color && { color: chipLooks[color].text },
        ]}>
        {value}
      </Text>
    </View>
  ));
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 12,
      paddingVertical: 12,
    },
    lines: {
      borderBottomWidth: 1,
      borderBottomColor: theme.cardBorder,
    },
    plain: {
      paddingHorizontal: 12,
    },
    boxes: {
      paddingHorizontal: 12,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    label: {
      flex: 1,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
    },
    importantLabel: {
      fontFamily: fonts.label,
    },
    value: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 18,
      textAlign: 'right',
    },
    importantValue: {
      color: theme.link,
      fontFamily: fonts.bold,
    },
  });
