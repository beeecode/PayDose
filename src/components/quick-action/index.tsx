import { Image } from 'expo-image';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

import { usePressSpring } from '@/hooks/use-press-spring';
import { fonts } from '@/theme/fonts';

const icons = {
  plus: require('@/assets/icons/plus-duotone.svg'),
  arrow: require('@/assets/icons/arrow-right-up-duotone.svg'),
};

type Props = {
  title: string;
  icon: keyof typeof icons;
  circleColor: string;
  iconColor: string;
  textColor: string;
  onPress: () => void;
};

// A round button with its name below it, used on Home and Wallet. The circle shrinks while pressed.
export function QuickAction({
  title,
  icon,
  circleColor,
  iconColor,
  textColor,
  onPress,
}: Props) {
  const press = usePressSpring();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Animated.View
        style={[
          styles.circle,
          { backgroundColor: circleColor, transform: [{ scale: press.scaleTo(0.9) }] },
        ]}>
        <Image source={icons[icon]} tintColor={iconColor} style={styles.icon} />
      </Animated.View>
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  pressed: {
    opacity: 0.85,
  },
  circle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  icon: {
    width: 26,
    height: 26,
  },
  title: {
    fontFamily: fonts.label,
    fontSize: 14,
    lineHeight: 17,
  },
});
