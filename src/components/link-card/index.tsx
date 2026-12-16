import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

const icons = {
  lock: require('@/assets/icons/lock-duotone.svg'),
  calendar: require('@/assets/icons/calendar-duotone.svg'),
};

type Props = {
  icon: keyof typeof icons;
  title: string;
  note: string;
  color: 'warm' | 'plain';
  onPress: () => void;
};

// A card that opens another screen.
export function LinkCard({ icon, title, note, color, onPress }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        color === 'warm' ? styles.warm : styles.plain,
        pressed && styles.pressed,
      ]}>
      <View style={styles.iconSpace}>
        <Image source={icons[icon]} tintColor={theme.link} style={styles.icon} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.note}>{note}</Text>
      </View>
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
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      padding: 10,
      borderRadius: 18,
    },
    warm: {
      backgroundColor: theme.warm,
    },
    plain: {
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
    },
    pressed: {
      opacity: 0.7,
    },
    iconSpace: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    icon: {
      width: 28,
      height: 28,
    },
    text: {
      flex: 1,
      gap: 3,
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
    arrow: {
      width: 20,
      height: 20,
      marginRight: 8,
    },
  });
