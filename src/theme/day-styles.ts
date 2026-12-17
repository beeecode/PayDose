import { StyleSheet } from 'react-native';

import type { Theme } from '@/hooks/use-theme';

// How a travel day looks: past, ready, saved or skipped.
export const getDayStyles = (theme: Theme) =>
  StyleSheet.create({
    past: {
      backgroundColor: theme.pastDay,
    },
    ready: {
      backgroundColor: theme.accent,
    },
    saved: {
      backgroundColor: theme.link,
    },
    skipped: {
      borderWidth: 1,
      borderColor: theme.muted,
    },
  });
