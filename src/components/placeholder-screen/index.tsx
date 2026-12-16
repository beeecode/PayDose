import { Link, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type Props = {
  title: string;
  next: Href;
};

// Temporary page. We delete this when the real screens are built.
export function PlaceholderScreen({ title, next }: Props) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Link href={next} style={[styles.link, { color: theme.link }]}>
        Next screen
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
  },
  link: {
    padding: 12,
    fontSize: 16,
    fontWeight: '600',
  },
});
