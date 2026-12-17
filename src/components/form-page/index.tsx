import { StatusBar } from 'expo-status-bar';
import { type ReactNode, useRef } from 'react';
import {
  KeyboardAvoidingView,
  type LayoutChangeEvent,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type HeaderAction, PageHeader } from '@/components/page-header';
import { PageTitle } from '@/components/page-title';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  header: string;
  headerAction?: HeaderAction;
  step?: number;
  steps?: number;
  // Some pages start without a title.
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer: ReactNode;
};

// The layout shared by the form screens.
// Sign-up has 6 steps and creating a plan has 7. Other forms have none.
export function FormPage({
  header,
  headerAction,
  step,
  steps = 6,
  title,
  subtitle,
  children,
  footer,
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const bottomSpace = Math.max(insets.bottom, 16);
  const scroll = useRef<ScrollViewInstance>(null);
  const content = useRef<ViewInstance>(null);
  const visibleHeight = useRef(0);
  const bars = Array.from({ length: steps }, (_, index) => index + 1);

  // The space left for the page gets smaller when the keyboard opens.
  function saveVisibleHeight(event: LayoutChangeEvent) {
    visibleHeight.current = event.nativeEvent.layout.height;
    showActiveField();
  }

  // Scrolls until the field being typed in is visible.
  function showActiveField() {
    const field = TextInput.State.currentlyFocusedInput();

    if (field && content.current) {
      field.measureLayout(content.current, (_x, y, _width, height) => {
        scroll.current?.scrollTo({ y: Math.max(0, y + height + 16 - visibleHeight.current) });
      });
    }
  }

  return (
    // Keeps the footer above the keyboard.
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={12 - bottomSpace}
      style={[styles.screen, { paddingTop: insets.top + 3 }]}>
      <StatusBar style={theme === colors.dark ? 'light' : 'dark'} />

      <View style={styles.header}>
        <PageHeader action={headerAction}>{header}</PageHeader>
      </View>

      {step && (
        <View style={styles.bars}>
          {bars.map((bar) => (
            <View
              key={bar}
              style={[styles.bar, bar < step && styles.barDone, bar === step && styles.barCurrent]}
            />
          ))}
        </View>
      )}

      <ScrollView
        ref={scroll}
        onLayout={saveVisibleHeight}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled">
        <View
          ref={content}
          onFocus={showActiveField}
          style={[styles.content, !step && styles.contentWithoutSteps]}>
          {step && (
            <Text style={styles.step}>
              STEP {step} OF {steps}
            </Text>
          )}
          {title && <PageTitle title={title} subtitle={subtitle} />}
          {children}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomSpace }]}>{footer}</View>
    </KeyboardAvoidingView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      paddingHorizontal: 20,
    },
    bars: {
      flexDirection: 'row',
      gap: 5,
      marginTop: 14,
      marginHorizontal: 20,
    },
    bar: {
      flex: 1,
      height: 5,
      borderRadius: 2.5,
      backgroundColor: theme.softBorder,
    },
    barDone: {
      backgroundColor: colors.brand.softBlue,
    },
    barCurrent: {
      backgroundColor: theme.primary,
    },
    content: {
      gap: 16,
      paddingTop: 11,
      paddingBottom: 16,
      paddingHorizontal: 20,
    },
    contentWithoutSteps: {
      paddingTop: 30,
    },
    step: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    footer: {
      gap: 12,
      paddingHorizontal: 20,
    },
  });
