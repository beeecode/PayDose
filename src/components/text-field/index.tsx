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
// The prefix is fixed text at the start, like +234.
export function TextField({
  label,
  icon,
  prefix,
  error,
  rightButton,
  inputRef,
  ...inputProps
}: Props) {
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
        <View style={styles.icon}>
          <Icon name={icon} />
        </View>
        {prefix && <Text style={styles.prefix}>{prefix}</Text>}
        <TextInput
          {...inputProps}
          ref={input}
          accessibilityLabel={prefix ? `${label}, starts with ${prefix}` : label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholderTextColor={colors.light.muted}
          keyboardAppearance="light"
          style={styles.input}
        />
        {rightButton}
      </Pressable>

      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 47,
    borderWidth: 1,
    borderColor: colors.light.softBorder,
    borderRadius: 14,
    backgroundColor: colors.light.surface,
  },
  boxFocused: {
    borderColor: colors.light.primary,
  },
  boxError: {
    borderColor: colors.light.error,
  },
  icon: {
    position: 'absolute',
    left: 13,
  },
  prefix: {
    marginRight: 6,
    color: colors.light.text,
    fontFamily: fonts.body,
    fontSize: 16,
  },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    paddingLeft: 0,
    paddingRight: 13,
    color: colors.light.text,
    fontFamily: fonts.body,
    fontSize: 16,
  },
});
