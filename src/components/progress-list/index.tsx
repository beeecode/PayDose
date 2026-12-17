import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Step = {
  title: string;
  note: string;
  state: 'done' | 'now' | 'late' | 'later';
};

// A card that shows which steps are done and which are left.
export function ProgressList({ steps }: { steps: Step[] }) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Progress</Text>

      {steps.map(({ title, note, state }) => (
        <View key={title} style={styles.step}>
          <View style={styles.iconSpace}>
            {state === 'done' && (
              <Image
                source={require('@/assets/icons/check-circle.svg')}
                tintColor={theme.success}
                style={styles.icon}
              />
            )}
            {state === 'now' && (
              <Image
                source={require('@/assets/icons/clock.svg')}
                tintColor={theme.link}
                style={styles.icon}
              />
            )}
            {state === 'late' && (
              <Image
                source={require('@/assets/icons/clock.svg')}
                tintColor={theme.warmText}
                style={styles.icon}
              />
            )}
            {state === 'later' && <View style={styles.circle} />}
          </View>

          <View style={styles.text}>
            <Text
              style={[
                styles.title,
                state === 'now' && styles.titleNow,
                state === 'late' && styles.titleLate,
              ]}>
              {title}
            </Text>
            <Text style={styles.note}>{note}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 6,
      padding: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 18,
      backgroundColor: theme.surface,
    },
    heading: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 20,
    },
    step: {
      minHeight: 46,
      flexDirection: 'row',
      gap: 11,
    },
    iconSpace: {
      width: 23,
      height: 23,
      marginTop: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    icon: {
      width: 23,
      height: 23,
    },
    circle: {
      width: 15,
      height: 15,
      borderWidth: 2,
      borderColor: theme.cardBorder,
      borderRadius: 7.5,
    },
    text: {
      flex: 1,
      gap: 1,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 20,
    },
    titleNow: {
      color: theme.link,
    },
    titleLate: {
      color: theme.warmText,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
  });
