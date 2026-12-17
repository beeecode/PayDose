import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BackButton } from '@/components/back-button';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export type HeaderAction = { title: string; onPress: () => void };

type Props = {
  children: string;
  action?: HeaderAction;
};

// The back button with the name of the page next to it.
// It can also have a small button on the right.
export function PageHeader({ children, action }: Props) {
  const styles = getStyles(useTheme());

  return (
    <View style={styles.header}>
      <BackButton color="white" outlined />
      <Text style={styles.text}>{children}</Text>
      {action && (
        <Pressable accessibilityRole="button" onPress={action.onPress} style={styles.action}>
          <Text style={styles.actionText}>{action.title}</Text>
        </Pressable>
      )}
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    header: {
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 13,
    },
    text: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 15,
      lineHeight: 18,
    },
    action: {
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: 12,
      borderRadius: 22,
      backgroundColor: theme.tint,
    },
    actionText: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 17,
    },
  });
