import { StyleSheet, Text, View } from 'react-native';

import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Shows that a transfer was submitted and is still processing.
export function TransactionSteps() {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.card}>
      <View style={styles.step}>
        <View style={[styles.line, styles.rightLine, styles.doneLine]} />
        <View style={[styles.dot, { backgroundColor: theme.success }]} />
        <Text style={styles.text}>Submitted</Text>
      </View>
      <View style={styles.step}>
        <View style={[styles.line, styles.leftLine, styles.doneLine]} />
        <View style={[styles.line, styles.rightLine]} />
        <View style={[styles.dot, { backgroundColor: theme.accent }]} />
        <Text style={[styles.text, styles.textNow]}>Processing</Text>
      </View>
      <View style={styles.step}>
        <View style={[styles.line, styles.leftLine]} />
        <View style={[styles.dot, { backgroundColor: theme.emptyBar }]} />
        <Text style={[styles.text, styles.textLater]}>Confirmation</Text>
      </View>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      minHeight: 72,
      flexDirection: 'row',
      paddingVertical: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 14,
      backgroundColor: theme.surface,
    },
    step: {
      flex: 1,
      alignItems: 'center',
      gap: 7,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
    },
    // Each line goes from the dot to the edge of its step.
    line: {
      position: 'absolute',
      top: 4,
      width: '50%',
      height: 2,
      backgroundColor: theme.emptyBar,
    },
    leftLine: {
      left: 0,
    },
    rightLine: {
      right: 0,
    },
    doneLine: {
      backgroundColor: theme.success,
    },
    text: {
      color: theme.text,
      fontFamily: fonts.body,
      fontSize: 11,
      lineHeight: 15,
      textAlign: 'center',
    },
    textNow: {
      fontFamily: fonts.label,
    },
    textLater: {
      color: theme.muted,
    },
  });
