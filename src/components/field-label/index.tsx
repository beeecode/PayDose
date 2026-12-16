import { StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// The small title above a field.
export function FieldLabel({ children }: { children: string }) {
  return <Text style={styles.label}>{children}</Text>;
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    color: colors.light.text,
    fontFamily: fonts.label,
    fontSize: 13,
    lineHeight: 16,
  },
});
