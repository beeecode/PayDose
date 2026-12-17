import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { InfoBox } from '@/components/info-box';
import { PageHeader } from '@/components/page-header';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

const getLooks = (theme: Theme) => ({
  error: {
    source: require('@/assets/icons/error.svg'),
    color: theme.error,
    background: theme.errorPanel,
  },
  wallet: {
    source: require('@/assets/icons/wallet-duotone.svg'),
    color: theme.warmText,
    background: theme.warm,
  },
  blueWallet: {
    source: require('@/assets/icons/wallet-duotone.svg'),
    color: theme.link,
    background: theme.tint,
  },
});

type Props = {
  // With a header, the page has a back button.
  header?: string;
  icon?: 'error' | 'wallet' | 'blueWallet';
  title: string;
  message: string;
  nextStep?: string;
  children: ReactNode;
  footer?: ReactNode;
};

// The layout for pages that explain a problem. Put the buttons inside it.
export function ProblemPage({
  header,
  icon = 'error',
  title,
  message,
  nextStep,
  children,
  footer,
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const look = getLooks(theme)[icon];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + (header ? 3 : 37), paddingBottom: Math.max(insets.bottom, 16) },
      ]}
      alwaysBounceVertical={false}>
      <StatusBar style={theme === colors.dark ? 'light' : 'dark'} />

      {header && (
        <View style={styles.header}>
          <PageHeader>{header}</PageHeader>
        </View>
      )}

      <View style={[styles.iconBox, { backgroundColor: look.background }]}>
        <Image source={look.source} tintColor={look.color} style={styles.icon} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>

      {nextStep && <InfoBox color="plain" title="What to do next" text={nextStep} />}
      {children}

      <View style={styles.footer}>{footer}</View>
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.background,
    },
    content: {
      flexGrow: 1,
      gap: 12,
      paddingHorizontal: 20,
    },
    header: {
      marginBottom: 18,
    },
    iconBox: {
      width: 52,
      height: 52,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: 16,
    },
    icon: {
      width: 32,
      height: 32,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 24,
      lineHeight: 30,
      textAlign: 'center',
    },
    message: {
      paddingHorizontal: 11,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 15,
      lineHeight: 21,
      textAlign: 'center',
    },
    // Keeps the footer at the bottom of the screen.
    footer: {
      marginTop: 'auto',
      paddingTop: 12,
    },
  });
