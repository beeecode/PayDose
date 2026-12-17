import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  note: string;
  on: boolean;
  onChange: (on: boolean) => void;
};

// A setting to turn on or off. Tapping anywhere on the card works.
export function SwitchCard({ title, note, on, onChange }: Props) {
  const styles = getStyles(useTheme());

  return (
    <Pressable
      role="switch"
      aria-checked={on}
      aria-label={`${title}. ${note}`}
      onPress={() => onChange(!on)}
      style={styles.card}>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.note}>{note}</Text>
      </View>
      <View style={[styles.switch, on && styles.switchOn]}>
        <View style={styles.circle} />
      </View>
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      minHeight: 68,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 11,
      paddingLeft: 11,
      paddingRight: 13,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 18,
      backgroundColor: theme.surface,
    },
    text: {
      flex: 1,
      gap: 5,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 17,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    switch: {
      width: 44,
      height: 26,
      padding: 3,
      alignItems: 'flex-start',
      borderRadius: 13,
      backgroundColor: theme.border,
    },
    switchOn: {
      alignItems: 'flex-end',
      backgroundColor: theme.primary,
    },
    circle: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: colors.brand.white,
    },
  });
