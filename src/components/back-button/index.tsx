import { Image } from 'expo-image';
import { router, useCanGoBack } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';

type Props = {
  color: 'white' | 'dark';
  outlined?: boolean;
};

const looks = {
  white: {
    background: colors.brand.white,
    icon: require('@/assets/icons/arrow-left-dark.svg'),
  },
  dark: {
    background: colors.brand.ink,
    icon: require('@/assets/icons/arrow-left-light.svg'),
  },
};

// The round button that goes back one screen.
export function BackButton({ color, outlined }: Props) {
  const theme = useTheme();
  const canGoBack = useCanGoBack();
  const look = looks[color];
  const outline = { backgroundColor: theme.surface, borderColor: theme.softBorder };

  // Hide the button when there is no page to go back to.
  if (!canGoBack) {
    return null;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Back"
      onPress={() => router.back()}
      style={[
        styles.button,
        { backgroundColor: look.background },
        outlined && [styles.outlined, outline],
      ]}>
      <Image
        source={look.icon}
        tintColor={outlined ? theme.text : undefined}
        style={styles.icon}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  outlined: {
    borderWidth: 1,
  },
  icon: {
    width: 27,
    height: 27,
  },
});
