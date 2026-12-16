import { Pressable, StyleSheet, Text } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  onPress: () => void;
};

// A small blue link, used under the main button.
export function TextLink({ title, onPress }: Props) {
  const styles = getStyles(useTheme());

  return (
    <Pressable
      accessibilityRole="link"
      hitSlop={{ top: 12, bottom: 16, left: 24, right: 24 }}
      onPress={onPress}
      style={styles.link}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    link: {
      alignSelf: 'center',
    },
    text: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
  });
