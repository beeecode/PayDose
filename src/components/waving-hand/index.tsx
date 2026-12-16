import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

// The hand next to the greeting, made of two pictures.
export function WavingHand() {
  return (
    <View style={styles.space}>
      <Image source={require('@/assets/icons/hand.svg')} style={styles.hand} />
      <Image source={require('@/assets/icons/hand-lines.svg')} style={styles.lines} />
    </View>
  );
}

const styles = StyleSheet.create({
  space: {
    width: 20,
    height: 20,
  },
  hand: {
    position: 'absolute',
    top: 1.6,
    left: 2.1,
    width: 14.45,
    height: 17.46,
    transform: [{ rotate: '-25deg' }],
  },
  lines: {
    position: 'absolute',
    top: 2.1,
    left: -0.2,
    width: 20.42,
    height: 12.5,
  },
});
