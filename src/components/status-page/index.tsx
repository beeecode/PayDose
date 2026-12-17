import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PageHeader } from '@/components/page-header';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  // With a header, the page has a back button.
  header?: string;
  label: string;
  title: string;
  done?: boolean;
  late?: boolean;
  children: ReactNode;
};

// The layout for pages where the user waits for something.
// The clock becomes a green tick when it is done, and orange when it is late.
export function StatusPage({ header, label, title, done, late, children }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const clockColor = late ? theme.warmText : theme.link;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + (header ? 3 : 37), paddingBottom: insets.bottom + 16 },
      ]}
      alwaysBounceVertical={false}>
      <StatusBar style={theme === colors.dark ? 'light' : 'dark'} />

      {header && (
        <View style={styles.pageHeader}>
          <PageHeader>{header}</PageHeader>
        </View>
      )}

      <View style={styles.header}>
        <View style={[styles.iconBox, late && styles.lateIconBox]}>
          <Image
            source={
              done
                ? require('@/assets/icons/check-circle.svg')
                : require('@/assets/icons/clock.svg')
            }
            tintColor={done ? theme.success : clockColor}
            style={styles.icon}
          />
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.label, late && styles.lateLabel]}>{label}</Text>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
        </View>
      </View>

      {children}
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
      gap: 12,
      paddingHorizontal: 20,
    },
    pageHeader: {
      marginBottom: 18,
    },
    header: {
      minHeight: 52,
      flexDirection: 'row',
      gap: 14,
    },
    iconBox: {
      width: 48,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
      backgroundColor: theme.tint,
    },
    lateIconBox: {
      backgroundColor: theme.warm,
    },
    icon: {
      width: 29,
      height: 29,
    },
    headerText: {
      flex: 1,
      paddingTop: 5,
    },
    label: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 16,
    },
    lateLabel: {
      color: theme.warmText,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 23,
      lineHeight: 29,
    },
  });
