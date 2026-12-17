import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

type Props = {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

// Demo only: press and hold what is inside to open the demo menu.
export function DemoMenuButton({ style, children }: Props) {
  return (
    <Pressable accessible={false} onLongPress={() => router.push('/demo-menu')} style={style}>
      {children}
    </Pressable>
  );
}
