import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

// Each icon with its real size.
const icons = {
  email: { source: require('@/assets/icons/email.svg'), width: 19.71, height: 16.04 },
  eye: { source: require('@/assets/icons/eye.svg'), width: 19.71, height: 16.04 },
  lock: { source: require('@/assets/icons/lock.svg'), width: 19.71, height: 19.71 },
  person: { source: require('@/assets/icons/person.svg'), width: 14.21, height: 18.79 },
  phone: { source: require('@/assets/icons/phone.svg'), width: 22, height: 22 },
};

export type IconName = keyof typeof icons;

// Shows an icon in the middle of a 22 by 22 space.
export function Icon({ name }: { name: IconName }) {
  const { source, width, height } = icons[name];

  return (
    <View style={styles.space}>
      <Image source={source} style={{ width, height }} />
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
