import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  onPress: () => void;
};

// A small row with a title and an arrow, for longer lists.
export function OptionRow({ title, onPress }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <Text style={styles.title}>{title}</Text>
      <Image
        source={require('@/assets/icons/arrow-right.svg')}
        tintColor={theme.muted}
        style={styles.arrow}
      />
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      minHeight: 46,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 11,
      paddingLeft: 11,
      paddingRight: 18,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      backgroundColor: theme.surface,
    },
    pressed: {
      opacity: 0.7,
    },
    title: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 15,
      lineHeight: 22,
    },
    arrow: {
      width: 20,
      height: 20,
    },
  });
