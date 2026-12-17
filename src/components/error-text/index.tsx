import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// A red message with a warning icon.
export function ErrorText({ children }: { children: string }) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.row} accessible accessibilityRole="alert" accessibilityLabel={children}>
      <Image
        source={require('@/assets/icons/error.svg')}
        tintColor={theme.error}
        style={styles.icon}
      />
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 8,
      marginTop: 12,
    },
    icon: {
      width: 18,
      height: 18,
      marginTop: 2,
    },
    text: {
      flex: 1,
      color: theme.error,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 19,
    },
  });
