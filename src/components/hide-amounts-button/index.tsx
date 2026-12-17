import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';

import { updateSettings, useSettings } from '@/data/settings';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// The eye that hides every amount. While they are hidden, it says Show.
export function HideAmountsButton({ filled }: { filled?: boolean }) {
  const { hideAmounts } = useSettings();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={hideAmounts ? 'Show amounts' : 'Hide amounts'}
      onPress={() => updateSettings({ hideAmounts: !hideAmounts })}
      style={[styles.button, filled && styles.filled]}>
      {hideAmounts ? (
        <Text style={styles.text} allowFontScaling={false}>
          Show
        </Text>
      ) : (
        <Image
          source={require('@/assets/icons/eye.svg')}
          tintColor={colors.brand.white}
          style={styles.eye}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  filled: {
    backgroundColor: colors.brand.deepBlue,
  },
  text: {
    color: colors.brand.white,
    fontFamily: fonts.label,
    fontSize: 12,
    lineHeight: 15,
  },
  eye: {
    width: 23.3,
    height: 19,
  },
});
