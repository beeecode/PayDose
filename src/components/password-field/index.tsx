import { type RefObject, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { Icon } from '@/components/icon';
import { TextField } from '@/components/text-field';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = TextInputProps & {
  label: string;
  error?: string;
  inputRef?: RefObject<TextInputInstance | null>;
};

// A text field that hides what is typed, with a button to show it.
export function PasswordField(props: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      {...props}
      icon="lock"
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoCorrect={false}
      rightButton={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          onPress={() => setVisible(!visible)}
          style={styles.button}>
          {visible ? <Text style={styles.hide}>Hide</Text> : <Icon name="eye" />}
        </Pressable>
      }
    />
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    marginRight: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hide: {
    color: colors.light.link,
    fontFamily: fonts.label,
    fontSize: 12,
    lineHeight: 17,
  },
});
