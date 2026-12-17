import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

// Each icon with its real size.
const icons = {
  bus: { source: require('@/assets/icons/bus.svg'), width: 19.71, height: 19.71 },
  calendar: { source: require('@/assets/icons/calendar.svg'), width: 19.71, height: 19.25 },
  clock: { source: require('@/assets/icons/clock-outline.svg'), width: 19.71, height: 19.71 },
  email: { source: require('@/assets/icons/email.svg'), width: 19.71, height: 16.04 },
  eye: { source: require('@/assets/icons/eye.svg'), width: 19.71, height: 16.04 },
  lock: { source: require('@/assets/icons/lock.svg'), width: 19.71, height: 19.71 },
  person: { source: require('@/assets/icons/person.svg'), width: 14.21, height: 18.79 },
  phone: { source: require('@/assets/icons/phone.svg'), width: 22, height: 22 },
  search: { source: require('@/assets/icons/search.svg'), width: 19.71, height: 19.71 },
  wallet: { source: require('@/assets/icons/wallet.svg'), width: 19.71, height: 16.04 },
};

export type IconName = keyof typeof icons;

// Shows an icon in the middle of a 22 by 22 space.
export function Icon({ name }: { name: IconName }) {
  const theme = useTheme();
  const { source, width, height } = icons[name];

  return (
    <View style={styles.space}>
      <Image source={source} tintColor={theme.muted} style={{ width, height }} />
    </View>
  );
}

const styles = StyleSheet.create({
  space: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
