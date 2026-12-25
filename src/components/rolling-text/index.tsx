import { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  type StyleProp,
  type TextStyle,
  useAnimatedValue,
  View,
} from 'react-native';

import { useReduceMotion } from '@/hooks/use-reduce-motion';

type Props = {
  text: string;
  // The height of one line. The text must fit on one line.
  lineHeight: number;
  style: StyleProp<TextStyle>;
};

// When the text changes, the old words rise out and the new ones come in from below.
export function RollingText({ text, lineHeight, style }: Props) {
  const [current, setCurrent] = useState(text);
  const [previous, setPrevious] = useState(text);
  const progress = useAnimatedValue(1);
  const reduceMotion = useReduceMotion();

  if (text !== current) {
    setPrevious(current);
    setCurrent(text);
  }

  useEffect(() => {
    if (previous === current) return;
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: reduceMotion ? 0 : 260,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
      useNativeDriver: true,
    }).start();
  }, [progress, previous, current, reduceMotion]);

  const oldY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -lineHeight] });
  const newY = progress.interpolate({ inputRange: [0, 1], outputRange: [lineHeight, 0] });
  const oldOpacity = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });

  return (
    <View style={[styles.window, { height: lineHeight }]}>
      {previous !== current && (
        <Animated.Text
          aria-hidden
          numberOfLines={1}
          style={[style, styles.old, { opacity: oldOpacity, transform: [{ translateY: oldY }] }]}>
          {previous}
        </Animated.Text>
      )}
      <Animated.Text numberOfLines={1} style={[style, { transform: [{ translateY: newY }] }]}>
        {current}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  window: {
    overflow: 'hidden',
  },
  old: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
