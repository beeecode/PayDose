import { useEffect } from 'react';
import { AccessibilityInfo, Animated, Easing, useAnimatedValue } from 'react-native';

// Gives a value that goes from 0 to 1 when the screen opens.
export function useEntrance(delay: number) {
  const progress = useAnimatedValue(0);

  useEffect(() => {
    async function play() {
      // Skip the movement if the user turned on Reduce Motion.
      const reduceMotion = await AccessibilityInfo.isReduceMotionEnabled();

      Animated.timing(progress, {
        toValue: 1,
        duration: reduceMotion ? 0 : 400,
        delay: reduceMotion ? 0 : delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }

    play();
  }, [progress, delay]);

  return progress;
}
