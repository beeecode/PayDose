import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  label: string;
  title: string;
  // Uses light text, for the dark top of the wallet.
  light?: boolean;
  children?: ReactNode;
};

// The big title on Home and Wallet. Children sit beside the small blue label.
export function TabTitle({ label, title, light, children }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <>
      <View style={styles.row}>
        <Text style={[styles.label, light && styles.lightLabel]} numberOfLines={1}>
          {label}
        </Text>
        {children}
      </View>
      <Text style={[styles.title, light && styles.lightTitle]} accessibilityRole="header">
        {title}
      </Text>
    </>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      height: 15,
    },
    label: {
      flexShrink: 1,
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    title: {
      marginTop: 7,
      color: theme.text,
      fontFamily: fonts.poster,
      fontSize: 36,
      lineHeight: 39,
    },
    lightLabel: {
      color: colors.brand.softBlue,
    },
    lightTitle: {
      color: colors.brand.white,
    },
  });
