import { type ReactNode, type RefObject, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  type TextInputProps,
  View,
} from 'react-native';

import { ErrorText } from '@/components/error-text';
import { FieldLabel } from '@/components/field-label';
import { Icon, type IconName } from '@/components/icon';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = TextInputProps & {
  label: string;
  icon: IconName;
  prefix?: string;
  error?: string;
  rightButton?: ReactNode;
  inputRef?: RefObject<TextInputInstance | null>;
};

// A box to type in, with a label above and an error below.
// The prefix is fixed text at the start, like +234. With multiline, the box is taller.
export function TextField({
  label,
  icon,
  prefix,
  error,
  rightButton,
  inputRef,
  multiline,
  ...inputProps
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [focused, setFocused] = useState(false);
  const ownRef = useRef<TextInputInstance>(null);
  const input = inputRef ?? ownRef;

  return (
    <View>
      <FieldLabel>{label}</FieldLabel>

      <Pressable
        accessible={false}
        onPress={() => input.current?.focus()}
        style={[styles.box, focused && styles.boxFocused, error && styles.boxError]}>
        <View style={[styles.icon, multiline && styles.topIcon]}>
          <Icon name={icon} />
        </View>
        {prefix && <Text style={styles.prefix}>{prefix}</Text>}
        <TextInput
          {...inputProps}
          multiline={multiline}
          ref={input}
          accessibilityLabel={prefix ? `${label}, starts with ${prefix}` : label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholderTextColor={theme.muted}
          keyboardAppearance={theme === colors.dark ? 'dark' : 'light'}
          style={[styles.input, multiline && styles.tallInput]}
        />
        {rightButton}
      </Pressable>

      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      minHeight: 56,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: 47,
      borderWidth: 1,
      borderColor: theme.softBorder,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    boxFocused: {
      borderColor: theme.primary,
    },
    boxError: {
      borderColor: theme.error,
    },
    icon: {
      position: 'absolute',
      left: 13,
    },
    topIcon: {
      top: 16,
    },
    prefix: {
      marginRight: 6,
      color: theme.text,
      fontFamily: fonts.body,
      fontSize: 16,
    },
    input: {
      flex: 1,
      alignSelf: 'stretch',
      paddingLeft: 0,
      paddingRight: 13,
      color: theme.text,
      fontFamily: fonts.body,
      fontSize: 16,
    },
    // Long text scrolls inside the box.
    tallInput: {
      minHeight: 100,
      maxHeight: 160,
      paddingTop: 16,
      paddingBottom: 14,
      lineHeight: 22,
      textAlignVertical: 'top',
    },
  });
