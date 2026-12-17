import { StyleSheet, Text } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  subtitle?: string;
};

// The big title of a page with a short sentence below it.
export function PageTitle({ title, subtitle }: Props) {
  const styles = getStyles(useTheme());

  return (
    <>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    title: {
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 26,
      lineHeight: 32,
      letterSpacing: -0.825,
    },
    subtitle: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 15,
      lineHeight: 23,
    },
  });
