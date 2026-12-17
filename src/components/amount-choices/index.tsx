import { Pressable, StyleSheet, Text, View } from 'react-native';

import { toNaira } from '@/helpers/money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  amount: number;
  // The amount that Max gives.
  max: number;
  onChoose: (amount: number) => void;
};

// Quick amounts to choose from.
export function AmountChoices({ amount, max, onChoose }: Props) {
  const styles = getStyles(useTheme());
  const choices = [
    { title: toNaira(1000), value: 1000 },
    { title: toNaira(2000), value: 2000 },
    { title: 'Max', value: max },
  ];
  const chosen = choices.find(({ value }) => amount > 0 && value === amount);

  return (
    <View style={styles.row}>
      {choices.map((choice) => (
        <Pressable
          key={choice.title}
          accessibilityRole="button"
          accessibilityState={{ selected: choice === chosen }}
          onPress={() => onChoose(choice.value)}
          style={[styles.choice, choice === chosen && styles.chosen]}>
          <Text style={[styles.text, choice === chosen && styles.chosenText]}>{choice.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 8,
    },
    choice: {
      flex: 1,
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    chosen: {
      borderColor: theme.primary,
      backgroundColor: theme.primary,
    },
    text: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 17,
    },
    chosenText: {
      color: theme.onPrimary,
    },
  });
