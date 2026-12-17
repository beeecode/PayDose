import { type Ref, useState } from 'react';
import { StyleSheet, Text, TextInput, type TextInputInstance, View } from 'react-native';

import { ErrorText } from '@/components/error-text';
import { FieldLabel } from '@/components/field-label';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  kind: 'code' | 'pin';
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoFocus?: boolean;
  inputRef?: Ref<TextInputInstance>;
};

// A row of boxes: six for a code, four for a PIN. A PIN shows dots.
// One invisible input on top does the typing.
export function CodeInput({
  kind,
  label,
  value,
  onChange,
  error,
  autoFocus,
  inputRef,
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [focused, setFocused] = useState(false);

  const isPin = kind === 'pin';
  const length = isPin ? 4 : 6;
  const boxes = Array.from({ length }, (_, index) => index);

  // Leave 2% of the row between the boxes.
  const boxWidth = (100 - 2 * (length - 1)) / length;

  return (
    <View>
      {label && <FieldLabel>{label}</FieldLabel>}

      <View>
        <View style={styles.boxes} importantForAccessibility="no-hide-descendants">
          {boxes.map((box) => (
            <View
              key={box}
              style={[
                styles.box,
                { width: `${boxWidth}%` },
                focused && box === value.length && styles.boxActive,
                error && styles.boxError,
              ]}>
              {isPin && value[box] ? (
                <View style={styles.dot} />
              ) : (
                <Text style={styles.digit} allowFontScaling={false}>
                  {value[box] ?? '–'}
                </Text>
              )}
            </View>
          ))}
        </View>

        <TextInput
          ref={inputRef}
          accessibilityLabel={label ?? 'Six-digit code'}
          autoFocus={autoFocus}
          autoComplete={isPin ? 'off' : 'one-time-code'}
          secureTextEntry={isPin}
          keyboardType="number-pad"
          keyboardAppearance={theme === colors.dark ? 'dark' : 'light'}
          caretHidden
          value={value}
          onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, length))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.input}
        />
      </View>

      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    boxes: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    box: {
      height: 62,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.softBorder,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    boxActive: {
      borderWidth: 2,
      borderColor: theme.link,
      backgroundColor: theme.activeTint,
    },
    boxError: {
      borderColor: theme.error,
    },
    digit: {
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 22,
      lineHeight: 27,
    },
    dot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: theme.text,
    },
    input: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      color: 'transparent',
      // Tiny, so a tap always lands after the last digit.
      fontSize: 1,
    },
  });
