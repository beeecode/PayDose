import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Each icon with its real size.
const icons = {
  wallet: { source: require('@/assets/icons/wallet.svg'), width: 16.1, height: 13.1 },
  question: { source: require('@/assets/icons/question-line.svg'), width: 18, height: 18 },
};

type Props = {
  title: string;
  color: 'blue' | 'red';
  icon?: keyof typeof icons;
  onPress: () => void;
};

// A small round button for extra actions. Red is for removing something.
export function PillButton({ title, color, icon, onPress }: Props) {
  const theme = useTheme();
  const isRed = color === 'red';
  const textColor = isRed ? theme.error : theme.link;
  const look = icon && icons[icon];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: isRed ? theme.errorPanel : theme.tint },
        pressed && styles.pressed,
      ]}>
      {look && (
        <Image
          source={look.source}
          tintColor={textColor}
          style={{ width: look.width, height: look.height }}
        />
      )}
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 22,
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    flexShrink: 1,
    fontFamily: fonts.label,
    fontSize: 13,
    lineHeight: 18,
  },
});
