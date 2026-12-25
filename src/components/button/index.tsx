import { Image } from 'expo-image';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { usePressSpring } from '@/hooks/use-press-spring';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  color: 'lime' | 'dark' | 'blue' | 'pale';
  small?: boolean;
  onPress: () => void;
};

const getLooks = (theme: Theme) => ({
  lime: {
    background: colors.brand.lime,
    text: colors.brand.ink,
    circle: colors.brand.ink,
    arrow: require('@/assets/icons/arrow-right-up-lime.svg'),
  },
  dark: {
    background: colors.brand.ink,
    text: colors.brand.white,
    circle: colors.brand.white,
    arrow: require('@/assets/icons/arrow-right-up-dark.svg'),
  },
  blue: {
    background: colors.brand.blue,
    text: colors.brand.white,
    circle: undefined,
    arrow: undefined,
  },
  pale: {
    background: theme.tint,
    text: theme.link,
    circle: undefined,
    arrow: undefined,
  },
});

// The main button. Only lime and dark have an arrow. It shrinks a little while pressed.
export function Button({ title, color, small, onPress }: Props) {
  const look = getLooks(useTheme())[color];
  const press = usePressSpring();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}>
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.button,
            { backgroundColor: look.background },
            !look.arrow && styles.plainButton,
            small && styles.smallButton,
            pressed && styles.pressed,
            { transform: [{ scale: press.scaleTo(0.97) }] },
          ]}>
          <Text style={[styles.title, small && styles.smallTitle, { color: look.text }]}>
            {title}
          </Text>
          {look.arrow && (
            <View style={[styles.circle, { backgroundColor: look.circle }]}>
              <Image source={look.arrow} style={styles.arrow} />
            </View>
          )}
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 54,
    paddingVertical: 10,
    borderRadius: 16,
  },
  plainButton: {
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  smallButton: {
    minHeight: 48,
  },
  pressed: {
    opacity: 0.9,
  },
  title: {
    fontFamily: fonts.label,
    fontSize: 15,
    lineHeight: 18,
    textAlign: 'center',
  },
  smallTitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  circle: {
    position: 'absolute',
    right: 10,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  arrow: {
    width: 22,
    height: 22,
    transform: [{ rotate: '45deg' }],
  },
});
