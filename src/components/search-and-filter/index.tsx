import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Two buttons at the top of Activity. Each one opens its own page.
export function SearchAndFilter() {
  const styles = getStyles(useTheme());

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/search-activity')}
        style={[styles.button, styles.search]}>
        <Icon name="search" />
        <Text style={styles.searchText} numberOfLines={1}>
          Search transactions
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/filter-activity')}
        style={[styles.button, styles.filter]}>
        <Text style={styles.filterText}>Filter</Text>
      </Pressable>
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 8,
    },
    button: {
      minHeight: 44,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 18,
    },
    search: {
      flex: 1,
      gap: 9,
      paddingHorizontal: 11,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.raised,
    },
    searchText: {
      flexShrink: 1,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 16,
    },
    filter: {
      paddingHorizontal: 18,
      backgroundColor: theme.activeTint,
    },
    filterText: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
  });
