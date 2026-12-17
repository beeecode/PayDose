import { Pressable, StyleSheet, Text, View } from 'react-native';

import { week } from '@/helpers/dates';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  days: number[];
  onChange: (days: number[]) => void;
};

// Seven buttons to choose days of the week.
export function DayPicker({ days, onChange }: Props) {
  const styles = getStyles(useTheme());

  function toggle(day: number) {
    onChange(days.includes(day) ? days.filter((other) => other !== day) : [...days, day]);
  }

  return (
    <View style={styles.row}>
      {week.map(({ number, short, name }) => {
        const chosen = days.includes(number);

        return (
          <Pressable
            key={number}
            role="checkbox"
            aria-checked={chosen}
            aria-label={name}
            onPress={() => toggle(number)}
            style={[styles.day, chosen && styles.dayChosen]}>
            <Text style={[styles.text, chosen && styles.textChosen]}>{short}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 5,
    },
    day: {
      flex: 1,
      height: 57,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 13,
      backgroundColor: theme.surface,
    },
    dayChosen: {
      borderColor: theme.primary,
      backgroundColor: theme.primary,
    },
    text: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 23,
    },
    textChosen: {
      color: theme.onPrimary,
    },
  });
