import { StyleSheet, Text } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// The small title above a field.
export function FieldLabel({ children }: { children: string }) {
  const styles = getStyles(useTheme());

  return <Text style={styles.label}>{children}</Text>;
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    label: {
      marginBottom: 6,
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
  });
