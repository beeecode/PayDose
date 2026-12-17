import type { ReactNode } from 'react';
import { StyleSheet, Text } from 'react-native';

import { type Detail, DetailList } from '@/components/detail-list';
import { Sheet } from '@/components/sheet';
import { SuccessTitle } from '@/components/success-title';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  details: Detail[];
  note: string;
  children: ReactNode;
  // Runs when an Android user presses the phone's back button.
  onBack: () => void;
};

// Good news at the bottom of the screen, with confetti. Put the buttons inside it.
export function SuccessSheet({
  visible,
  title,
  message,
  details,
  note,
  children,
  onBack,
}: Props) {
  const styles = getStyles(useTheme());

  return (
    <Sheet visible={visible} onClose={onBack}>
      <SuccessTitle title={title} message={message} confetti />

      <Text style={styles.heading}>Details</Text>
      <DetailList details={details} />

      <Text style={styles.note}>{note}</Text>
      {children}
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    heading: {
      marginTop: 38,
      marginBottom: -3,
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 14,
      lineHeight: 19,
    },
    note: {
      marginTop: 18,
      marginBottom: 24,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
  });
