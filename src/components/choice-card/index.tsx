import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  title: string;
  text?: string;
  chosen: boolean;
  onPress: () => void;
};

// One answer in a list where only one can be chosen.
export function ChoiceCard({ title, text, chosen, onPress }: Props) {
  const styles = getStyles(useTheme());

  return (
    <Pressable
      role="radio"
      aria-checked={chosen}
      onPress={onPress}
      style={[styles.card, chosen && styles.cardChosen]}>
      <View style={styles.row}>
        <View style={[styles.circle, chosen && styles.circleChosen]}>
          {chosen && <View style={styles.dot} />}
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      {!!text && <Text style={styles.text}>{text}</Text>}
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 6,
      padding: 15,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 18,
      backgroundColor: theme.surface,
    },
    // The border is thicker, so the space inside is smaller.
    cardChosen: {
      padding: 14,
      borderWidth: 2,
      borderColor: theme.link,
      backgroundColor: theme.tint,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    circle: {
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.softBorder,
      borderRadius: 12,
      backgroundColor: theme.surface,
    },
    circleChosen: {
      borderColor: theme.link,
      backgroundColor: theme.primary,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: theme.onPrimary,
    },
    title: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 15,
      lineHeight: 18,
    },
    text: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
  });
