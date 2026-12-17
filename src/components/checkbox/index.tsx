import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorText } from '@/components/error-text';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
};

// A sentence with a box to tick. Tapping the sentence works too.
export function Checkbox({ label, checked, onChange, error }: Props) {
  const styles = getStyles(useTheme());

  return (
    <View>
      <Pressable
        role="checkbox"
        aria-checked={checked}
        aria-label={label}
        onPress={() => onChange(!checked)}
        style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <View style={[styles.box, error && styles.boxError, checked && styles.boxChecked]}>
          {checked && (
            <Image
              source={require('@/assets/icons/check-circle.svg')}
              tintColor={colors.brand.white}
              style={styles.tick}
            />
          )}
        </View>
      </Pressable>

      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      paddingRight: 12,
    },
    label: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 19,
    },
    box: {
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1.5,
      borderColor: theme.border,
      borderRadius: 6,
      backgroundColor: theme.surface,
    },
    boxError: {
      borderColor: theme.error,
    },
    boxChecked: {
      borderColor: theme.primary,
      backgroundColor: theme.primary,
    },
    tick: {
      width: 18,
      height: 18,
    },
  });
