import { useEffect, useState } from 'react';
import { Animated, Easing, useAnimatedValue } from 'react-native';

import { useReduceMotion } from '@/hooks/use-reduce-motion';

// Counts smoothly from the old number to the new one when it changes.
export function useCountingNumber(value: number) {
  const [shown, setShown] = useState(value);
  const counter = useAnimatedValue(value);
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    const id = counter.addListener((state) => setShown(Math.round(state.value)));
    return () => counter.removeListener(id);
  }, [counter]);

  useEffect(() => {
    Animated.timing(counter, {
      toValue: value,
      duration: reduceMotion ? 0 : 700,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [counter, value, reduceMotion]);

  return shown;
}
