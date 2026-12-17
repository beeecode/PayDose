import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { updateSettings } from '@/data/settings';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// Switches the app between light and dark.
export function AppearanceCard() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const isDark = theme === colors.dark;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => updateSettings({ darkMode: !isDark })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Text style={styles.title}>Appearance · {isDark ? 'Dark' : 'Light'} mode</Text>
      <View style={styles.row}>
        <Text style={styles.note}>Switch to {isDark ? 'light' : 'dark'} mode</Text>
        <Image
          source={require('@/assets/icons/arrow-right-up-dark.svg')}
          tintColor={theme.muted}
          style={styles.arrow}
        />
      </View>
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 5,
      padding: 14,
      borderRadius: 18,
      backgroundColor: theme.activeTint,
    },
    pressed: {
      opacity: 0.7,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
    arrow: {
      width: 16,
      height: 16,
    },
  });
