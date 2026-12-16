import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  text: string;
};

// A pale blue box with something the user should know.
export function InfoBox({ title, text }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      gap: 5,
      padding: 14,
      borderRadius: 18,
      backgroundColor: theme.activeTint,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    text: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
  });
