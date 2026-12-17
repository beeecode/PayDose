import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  message: string;
  confetti?: boolean;
};

// The green tick and the words at the top of a good news popup.
export function SuccessTitle({ title, message, confetti }: Props) {
  const styles = getStyles(useTheme());

  return (
    <>
      {confetti && (
        <Image source={require('@/assets/images/confetti.svg')} style={styles.confetti} />
      )}
      <View style={styles.mark}>
        <Image source={require('@/assets/icons/tick.svg')} style={styles.tick} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    confetti: {
      position: 'absolute',
      top: 0,
      alignSelf: 'center',
      width: 366,
      height: 72,
    },
    mark: {
      width: 46,
      height: 46,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: 32,
      borderRadius: 23,
      backgroundColor: colors.brand.green,
    },
    tick: {
      width: 30,
      height: 30,
    },
    title: {
      marginTop: 18,
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 19,
      lineHeight: 26,
      textAlign: 'center',
    },
    message: {
      marginTop: 6,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
      textAlign: 'center',
    },
  });
