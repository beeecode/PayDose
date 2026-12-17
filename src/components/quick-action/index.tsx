import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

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

// A round button with its name below it, used on Home and Wallet.
export function QuickAction({
  title,
  icon,
  circleColor,
  iconColor,
  textColor,
  onPress,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <View style={[styles.circle, { backgroundColor: circleColor }]}>
        <Image source={icons[icon]} tintColor={iconColor} style={styles.icon} />
      </View>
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
    opacity: 0.7,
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
