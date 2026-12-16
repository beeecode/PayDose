import type { ReactNode } from 'react';
import { Animated, type StyleProp, type ViewStyle } from 'react-native';

import { useEntrance } from '@/hooks/use-entrance';

type Props = {
  delay: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

// Fades its content in while moving it up.
export function RiseIn({ delay, style, children }: Props) {
  const progress = useEntrance(delay);
  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });

  return (
    <Animated.View style={[style, { opacity: progress, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}
