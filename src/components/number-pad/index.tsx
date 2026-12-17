import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

const rows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['00', '0', 'Delete'],
];

const BIGGEST_AMOUNT = 9_999_999;

type Props = {
  amount: number;
  onChange: (amount: number) => void;
};

// Our own keys for typing an amount. Press and hold Delete to clear it.
export function NumberPad({ amount, onChange }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  function press(key: string) {
    if (key === 'Delete') {
      onChange(Math.floor(amount / 10));
      return;
    }
    const next = Number(`${amount}${key}`);
    if (next <= BIGGEST_AMOUNT) onChange(next);
  }

  return (
    <View style={styles.pad}>
      {rows.map((keys) => (
        <View key={keys[0]} style={styles.row}>
          {keys.map((key) => (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityLabel={key}
              onPress={() => press(key)}
              onLongPress={key === 'Delete' ? () => onChange(0) : undefined}
              style={({ pressed }) => [styles.key, pressed && styles.pressed]}>
              {key === 'Delete' ? (
                <Image
                  source={require('@/assets/icons/backspace.svg')}
                  tintColor={theme.text}
                  style={styles.icon}
                />
              ) : (
                <Text style={styles.number} maxFontSizeMultiplier={1.3}>
                  {key}
                </Text>
              )}
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    pad: {
      gap: 6,
    },
    row: {
      flexDirection: 'row',
      gap: 10,
    },
    key: {
      flex: 1,
      minHeight: 42,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      backgroundColor: theme.raised,
    },
    pressed: {
      backgroundColor: theme.activeTint,
    },
    number: {
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 21,
      lineHeight: 26,
    },
    icon: {
      width: 24,
      height: 24,
    },
  });
