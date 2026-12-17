import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

const icons = {
  activity: require('@/assets/icons/activity-duotone.svg'),
  search: require('@/assets/icons/search.svg'),
  bell: require('@/assets/icons/bell-duotone.svg'),
};

type Props = {
  icon: keyof typeof icons;
  title: string;
  message: string;
};

// Says that there is nothing to show.
export function EmptyState({ icon, title, message }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.content}>
      <View style={styles.iconBox}>
        <Image
          source={icons[icon]}
          tintColor={theme.link}
          contentFit="contain"
          style={styles.icon}
        />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      alignItems: 'center',
      gap: 12,
    },
    iconBox: {
      width: 56,
      height: 56,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
      backgroundColor: theme.tint,
    },
    icon: {
      width: 34,
      height: 34,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 24,
      lineHeight: 30,
      textAlign: 'center',
    },
    message: {
      paddingHorizontal: 16,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 14,
      lineHeight: 20,
      textAlign: 'center',
    },
  });
