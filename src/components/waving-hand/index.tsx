import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

// The hand next to the greeting, made of two pictures.
export function WavingHand({ size = 20 }: { size?: number }) {
  const styles = getStyles(size / 20);

  return (
    <View style={styles.space}>
      <Image source={require('@/assets/icons/hand.svg')} style={styles.hand} />
      <Image source={require('@/assets/icons/hand-lines.svg')} style={styles.lines} />
    </View>
  );
}

const getStyles = (scale: number) =>
  StyleSheet.create({
    space: {
      width: 20 * scale,
      height: 20 * scale,
    },
    hand: {
      position: 'absolute',
      top: 1.6 * scale,
      left: 2.1 * scale,
      width: 14.45 * scale,
      height: 17.46 * scale,
      transform: [{ rotate: '-25deg' }],
    },
    lines: {
      position: 'absolute',
      top: 2.1 * scale,
      left: -0.2 * scale,
      width: 20.42 * scale,
      height: 12.5 * scale,
    },
  });
