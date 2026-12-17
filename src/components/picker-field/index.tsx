import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { ErrorText } from '@/components/error-text';
import { FieldLabel } from '@/components/field-label';
import { Icon } from '@/components/icon';
import { Sheet } from '@/components/sheet';
import { startOfDay } from '@/helpers/dates';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  label: string;
  mode: 'date' | 'time';
  value?: Date;
  // The value in words, or what to do when there is no value yet.
  text: string;
  earliest?: Date;
  latest?: Date;
  onChange: (value: Date) => void;
  error?: string;
};

const isAndroid = Platform.OS === 'android';

// A box that opens the phone's own date or time picker.
export function PickerField({
  label,
  mode,
  value,
  text,
  earliest,
  latest,
  onChange,
  error,
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [open, setOpen] = useState(false);
  // What the picker shows before the user taps Done.
  const [draft, setDraft] = useState(new Date());

  const iphoneLook = mode === 'date' ? 'inline' : 'spinner';

  function openPicker() {
    setDraft(value ?? earliest ?? new Date());
    setOpen(true);
  }

  function close() {
    setOpen(false);
  }

  function choose(date: Date) {
    close();
    onChange(mode === 'date' ? startOfDay(date) : date);
  }

  const picker = (
    <DateTimePicker
      mode={mode}
      display={isAndroid ? 'default' : iphoneLook}
      value={draft}
      minimumDate={earliest}
      maximumDate={latest}
      themeVariant={theme === colors.dark ? 'dark' : 'light'}
      accentColor={theme.link}
      onValueChange={(_event, date) => (isAndroid ? choose(date) : setDraft(date))}
      onDismiss={close}
    />
  );

  return (
    <View>
      <FieldLabel>{label}</FieldLabel>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${text}`}
        onPress={openPicker}
        style={[styles.box, error && styles.boxError]}>
        <Icon name={mode === 'date' ? 'calendar' : 'clock'} />
        <Text style={[styles.text, !value && styles.emptyText]}>{text}</Text>
      </Pressable>

      {error && <ErrorText>{error}</ErrorText>}

      {/* Android opens its own window. On iPhone we show the picker in a sheet. */}
      {isAndroid && open && picker}
      {!isAndroid && (
        <Sheet visible={open} title={label} onClose={close}>
          <View style={styles.picker}>{picker}</View>
          <Button title="Done" color="blue" small onPress={() => choose(draft)} />
        </Sheet>
      )}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      minHeight: 56,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingHorizontal: 13,
      borderWidth: 1,
      borderColor: theme.softBorder,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    boxError: {
      borderColor: theme.error,
    },
    text: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.body,
      fontSize: 16,
      lineHeight: 21,
    },
    emptyText: {
      color: theme.muted,
    },
    // A little wider than the rest, so the calendar fits on small phones.
    picker: {
      marginTop: 4,
      marginBottom: 16,
      marginHorizontal: -10,
    },
  });
