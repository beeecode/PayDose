import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { LinkCard } from '@/components/link-card';
import { TabPage } from '@/components/tab-page';
import { WavingHand } from '@/components/waving-hand';
import { newAccount } from '@/data/new-account';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Home for someone who has not verified their identity.
export default function HomeScreen() {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <TabPage>
      <View style={styles.greeting}>
        <Text style={styles.name} numberOfLines={1}>
          HEY, {newAccount.firstName.toUpperCase()}!
        </Text>
        <WavingHand />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {"LET'S MOVE."}
      </Text>

      <View style={styles.cards}>
        <View style={styles.balance}>
          <Text style={styles.balanceLabel}>AVAILABLE BALANCE</Text>
          <Text style={styles.amount}>₦0.00</Text>
          <Text style={styles.plan}>No active transport plan</Text>
        </View>

        <LinkCard
          icon="lock"
          title="Verify your identity"
          note="Required to add or withdraw money"
          color="warm"
          onPress={() => router.push('/identity/introduction')}
        />
        <LinkCard
          icon="calendar"
          title="Explore your transport plan"
          note="See how daily fare works"
          color="plain"
          onPress={() => router.navigate('/plans')}
        />
      </View>
    </TabPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    greeting: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      height: 15,
    },
    name: {
      flexShrink: 1,
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    title: {
      marginTop: 7,
      color: theme.text,
      fontFamily: fonts.poster,
      fontSize: 36,
      lineHeight: 39,
    },
    cards: {
      gap: 16,
      marginTop: 33,
    },
    balance: {
      minHeight: 142,
      paddingVertical: 11,
      paddingHorizontal: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 20,
      backgroundColor: theme.surface,
    },
    balanceLabel: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
    amount: {
      marginTop: 5,
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 32,
      lineHeight: 40,
      letterSpacing: -0.9,
    },
    plan: {
      marginTop: 15,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
  });
