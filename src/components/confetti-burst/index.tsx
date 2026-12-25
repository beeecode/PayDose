import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, useAnimatedValue, View } from 'react-native';

import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { colors } from '@/theme/colors';

const PIECES = 24;
const { blue, orange, green, softBlue } = colors.brand;
const pieceColors = [blue, orange, green, softBlue];
const steps = [0, 0.25, 0.5, 0.75, 1];

// Where each piece goes. They fly up and out, then fall. The same every time.
const pieces = Array.from({ length: PIECES }, (_, i) => {
  const side = Math.sin(i * 12.4);
  const height = 120 + 50 * Math.cos(i * 7);
  return {
    color: pieceColors[i % pieceColors.length],
    round: i % 2 === 1,
    // Leans left, away from the edge of the screen.
    x: steps.map((p) => (side * 90 - 40) * p),
    y: steps.map((p) => -height * p + 170 * p * p),
    turn: steps.map((p) => `${(i + p * 10) * 57}deg`),
  };
});

// A short burst of paper pieces. It plays each time `play` goes up.
export function ConfettiBurst({ play }: { play: number }) {
  const progress = useAnimatedValue(0);
  const reduceMotion = useReduceMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (play === 0 || reduceMotion) return;
    setPlaying(true);
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 1100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => setPlaying(false));
  }, [play, progress, reduceMotion]);

  if (!playing) return null;

  const opacity = progress.interpolate({
    inputRange: [0, 0.05, 0.5, 1],
    outputRange: [0, 1, 1, 0],
  });

  return (
    <View pointerEvents="none" aria-hidden style={styles.origin}>
      {pieces.map((piece, i) => (
        <Animated.View
          key={i}
          style={[
            styles.piece,
            piece.round && styles.round,
            {
              backgroundColor: piece.color,
              opacity,
              transform: [
                { translateX: progress.interpolate({ inputRange: steps, outputRange: piece.x }) },
                { translateY: progress.interpolate({ inputRange: steps, outputRange: piece.y }) },
                { rotate: progress.interpolate({ inputRange: steps, outputRange: piece.turn }) },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  origin: {
    position: 'absolute',
    top: '50%',
    right: 28,
    width: 0,
    height: 0,
    zIndex: 1,
  },
  piece: {
    position: 'absolute',
    width: 7,
    height: 4,
  },
  round: {
    borderRadius: 2,
  },
});
