import { Animated, useAnimatedValue } from 'react-native';

import { useReduceMotion } from '@/hooks/use-reduce-motion';

// A value that is 0 at rest and 1 while pressed. It follows the finger quickly,
// then springs back with one small bounce.
export function usePressSpring() {
  const progress = useAnimatedValue(0);
  const reduceMotion = useReduceMotion();

  function onPressIn() {
    if (reduceMotion) return;
    Animated.spring(progress, {
      toValue: 1,
      stiffness: 900,
      damping: 50,
      useNativeDriver: true,
    }).start();
  }

  function onPressOut() {
    Animated.spring(progress, {
      toValue: 0,
      stiffness: 280,
      damping: 22,
      useNativeDriver: true,
    }).start();
  }

  // Grows or shrinks something while it is pressed. 0.97 is a little smaller.
  function scaleTo(pressedScale: number) {
    return progress.interpolate({ inputRange: [0, 1], outputRange: [1, pressedScale] });
  }

  return { progress, scaleTo, onPressIn, onPressOut };
}
