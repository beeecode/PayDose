import { Image } from 'expo-image';
import { Pressable, type PressableProps, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Each tab has a normal icon and a filled one for when it is selected.
const icons = {
  home: {
    normal: { source: require('@/assets/icons/tabs/home.svg'), width: 23.29, height: 23.29 },
    selected: { source: require('@/assets/icons/tabs/home-active.svg'), width: 26, height: 26 },
  },
  plans: {
    normal: { source: require('@/assets/icons/tabs/plans.svg'), width: 23.29, height: 22.75 },
    selected: { source: require('@/assets/icons/tabs/plans-active.svg'), width: 26, height: 26 },
  },
  wallet: {
    normal: { source: require('@/assets/icons/tabs/wallet.svg'), width: 23.29, height: 18.96 },
    selected: { source: require('@/assets/icons/tabs/wallet-active.svg'), width: 22.48, height: 18.96 },
  },
  activity: {
    normal: { source: require('@/assets/icons/tabs/activity.svg'), width: 23.29, height: 23.29 },
    selected: { source: require('@/assets/icons/tabs/activity-active.svg'), width: 26, height: 26 },
  },
  profile: {
    normal: { source: require('@/assets/icons/tabs/profile.svg'), width: 16.79, height: 22.21 },
    selected: { source: require('@/assets/icons/tabs/profile-active.svg'), width: 26, height: 26 },
  },
};

type Props = PressableProps & {
  title: string;
  icon: keyof typeof icons;
  isFocused?: boolean;
};

// One button in the bottom tab bar. The router fills in isFocused.
export function TabButton({ title, icon, isFocused, ...buttonProps }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  const { source, width, height } = isFocused ? icons[icon].selected : icons[icon].normal;
  const color = isFocused ? theme.link : theme.muted;

  return (
    <Pressable
      {...buttonProps}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={styles.button}>
      <View style={[styles.iconSpace, isFocused && styles.iconSelected]}>
        <Image source={source} tintColor={color} style={{ width, height }} />
      </View>
      <Text style={[styles.title, { color }]} maxFontSizeMultiplier={1.2}>
        {title}
      </Text>
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      flex: 1,
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: 4,
      gap: 6,
    },
    iconSpace: {
      width: 46,
      height: 29,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 14.5,
    },
    iconSelected: {
      backgroundColor: theme.tint,
    },
    title: {
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
  });
