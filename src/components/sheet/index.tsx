import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RiseIn } from '@/components/rise-in';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  title?: string;
  // Runs for the X, and for the back button on Android.
  onClose: () => void;
  children: ReactNode;
};

// A card that opens at the bottom of the screen. With a title, it also has an X.
export function Sheet({ visible, title, onClose, children }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const space = { paddingTop: insets.top + 12, paddingBottom: Math.max(insets.bottom, 12) };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}>
      <View style={[styles.shade, space]}>
        <RiseIn delay={0} style={styles.sheet}>
          {title && (
            <View style={styles.header}>
              <Text style={styles.title} accessibilityRole="header">
                {title}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close"
                onPress={onClose}
                style={styles.close}>
                <Image
                  source={require('@/assets/icons/close.svg')}
                  tintColor={theme.text}
                  style={styles.closeIcon}
                />
              </Pressable>
            </View>
          )}
          <ScrollView contentContainerStyle={styles.content} alwaysBounceVertical={false}>
            {children}
          </ScrollView>
        </RiseIn>
      </View>
    </Modal>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    shade: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: 12,
      backgroundColor: theme.shade,
    },
    sheet: {
      flexShrink: 1,
      overflow: 'hidden',
      borderRadius: 24,
      backgroundColor: theme.surface,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 8,
      paddingLeft: 18,
      paddingRight: 6,
    },
    title: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 19,
      lineHeight: 26,
    },
    close: {
      width: 44,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },
    closeIcon: {
      width: 15.5,
      height: 15.5,
    },
    content: {
      paddingBottom: 18,
      paddingHorizontal: 18,
    },
  });
