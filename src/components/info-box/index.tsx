import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  text: string;
  color?: 'blue' | 'warm' | 'plain';
};

// A box with something the user should know.
export function InfoBox({ title, text, color = 'blue' }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={[styles.box, styles[color]]}>
      <Text
        style={[
          styles.title,
          color === 'blue' && styles.smallTitle,
          color === 'warm' && styles.warmTitle,
        ]}>
        {title}
      </Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      gap: 6,
      padding: 14,
      borderRadius: 14,
    },
    blue: {
      gap: 5,
      borderRadius: 18,
      backgroundColor: theme.activeTint,
    },
    warm: {
      backgroundColor: theme.warm,
    },
    plain: {
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.surface,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 20,
    },
    smallTitle: {
      fontSize: 13,
      lineHeight: 16,
    },
    warmTitle: {
      color: theme.warmText,
    },
    text: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
  });
