import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  children: ReactNode;
  // Runs when an Android user presses the phone's back button.
  onBack: () => void;
};

// A success message on top of the screen. Put the buttons inside it.
export function Popup({ visible, title, message, children, onBack }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onBack}>
      <View style={styles.shade}>
        <View style={styles.box}>
          <View style={styles.icon}>
            <Image
              source={require('@/assets/icons/check-circle-large.svg')}
              tintColor={theme.success}
              style={styles.check}
            />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.message}>{message}</Text>
          {children}
        </View>
      </View>
    </Modal>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    shade: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: 12,
      backgroundColor: theme.shade,
    },
    box: {
      gap: 12,
      padding: 18,
      borderRadius: 24,
      backgroundColor: theme.surface,
      boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.15)',
    },
    icon: {
      width: 52,
      height: 52,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: 18,
      backgroundColor: theme.successTint,
    },
    check: {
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
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 14,
      lineHeight: 20,
      textAlign: 'center',
    },
  });
