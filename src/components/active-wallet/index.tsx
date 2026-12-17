import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HideAmountsButton } from '@/components/hide-amounts-button';
import { QuickAction } from '@/components/quick-action';
import { TabStatusBar } from '@/components/tab-status-bar';
import { TabTitle } from '@/components/tab-title';
import { TransactionRow } from '@/components/transaction-row';
import { useAccount } from '@/data/account';
import { useTransactions } from '@/data/transactions';
import { getPercent } from '@/helpers/money';
import { openAddMoney } from '@/helpers/open-add-money';
import {
  getTransactionInfo,
  getTransactionNote,
  getTransactionSign,
  openTransaction,
} from '@/helpers/transactions';
import { openWithdraw } from '@/helpers/withdrawal';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// Wallet for someone who has a running plan.
export function ActiveWallet() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const money = useMoney();

  const { firstName, lastName, bankName, accountNumber, available, saved } = useAccount();
  const latest = useTransactions().slice(0, 3);
  const total = available + saved;
  const availablePart = getPercent(available, total);
  const savedPart = total > 0 ? 100 - availablePart : 0;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.pageContent}
      bounces={false}
      overScrollMode="never">
      <TabStatusBar style="light" />

      <View style={[styles.top, { paddingTop: insets.top + 9 }]}>
        <TabTitle label="MONEY IN MOTION" title="YOUR WALLET." light />

        <Text style={styles.totalLabel}>Total balance</Text>
        <View style={styles.totalRow}>
          <Text style={styles.total} numberOfLines={1} adjustsFontSizeToFit>
            {money(total)}
          </Text>
          <HideAmountsButton />
        </View>

        <View style={styles.bar}>
          <View style={[styles.availableBar, { width: `${availablePart}%` }]} />
        </View>

        <View style={styles.split}>
          <View style={styles.half}>
            <Text style={styles.availableLabel}>AVAILABLE · {availablePart}%</Text>
            <Text style={styles.halfAmount}>{money(available)}</Text>
          </View>
          <View style={styles.half}>
            <Text style={styles.savedLabel}>SAVED FARE · {savedPart}%</Text>
            <Text style={styles.halfAmount}>{money(saved)}</Text>
          </View>
        </View>

        <Text style={styles.topNote}>Your saved fare becomes available on travel days.</Text>
      </View>

      <View style={[styles.surface, { paddingBottom: insets.bottom + 100 }]}>
        <View style={styles.actions}>
          <QuickAction
            title="Add money"
            icon="plus"
            circleColor={colors.brand.blue}
            iconColor={colors.brand.white}
            textColor={theme.text}
            onPress={openAddMoney}
          />
          <QuickAction
            title="Withdraw"
            icon="arrow"
            circleColor={theme.tint}
            iconColor={theme.link}
            textColor={theme.text}
            onPress={openWithdraw}
          />
        </View>

        <Text style={styles.accountLabel}>YOUR DEPOSIT ACCOUNT</Text>
        <Pressable accessibilityRole="button" onPress={openAddMoney} style={styles.account}>
          <Image
            source={require('@/assets/images/wallet-lines.svg')}
            tintColor={theme.link}
            style={styles.accountLines}
          />
          <Image
            source={require('@/assets/icons/wallet-duotone.svg')}
            tintColor={theme.link}
            style={styles.accountIcon}
          />
          <Text style={styles.accountNumber}>•••• •• {accountNumber.slice(-4)}</Text>
          <Text style={styles.note}>
            {firstName} {lastName} · {bankName}
          </Text>
          <Text style={styles.accountLink}>Copy or share details</Text>
        </Pressable>

        <Text style={styles.heading} accessibilityRole="header">
          Recent transactions
        </Text>
        {latest.map((item) => (
          <TransactionRow
            key={item.id}
            title={getTransactionInfo(item.kind).title}
            note={getTransactionNote(item)}
            amount={`${getTransactionSign(item)}${money(item.amount)}`}
            onPress={() => openTransaction(item)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    page: {
      backgroundColor: theme.walletTop,
    },
    pageContent: {
      flexGrow: 1,
    },

    // The dark part
    top: {
      paddingBottom: 23,
      paddingHorizontal: 20,
    },
    totalLabel: {
      marginTop: 29,
      color: colors.brand.white,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 16,
    },
    totalRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginTop: 3,
      marginRight: -10,
    },
    total: {
      flex: 1,
      color: colors.brand.white,
      fontFamily: fonts.number,
      fontSize: 40,
      lineHeight: 49,
      letterSpacing: -2,
    },
    bar: {
      height: 15,
      overflow: 'hidden',
      marginTop: 32,
      borderRadius: 8,
      backgroundColor: theme.link,
    },
    availableBar: {
      height: 15,
      backgroundColor: colors.brand.orange,
    },
    split: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 17,
    },
    half: {
      flex: 1,
      gap: 4,
    },
    availableLabel: {
      color: colors.brand.softOrange,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 14,
    },
    savedLabel: {
      color: colors.brand.softBlue,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 14,
    },
    halfAmount: {
      color: colors.brand.white,
      fontFamily: fonts.number,
      fontSize: 24,
      lineHeight: 30,
      letterSpacing: -0.9,
    },
    topNote: {
      marginTop: 13,
      color: colors.brand.softBlue,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },

    // The rounded part
    surface: {
      flexGrow: 1,
      paddingTop: 20,
      paddingHorizontal: 20,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      backgroundColor: theme.background,
    },
    actions: {
      flexDirection: 'row',
      gap: 10,
    },
    accountLabel: {
      marginTop: 17,
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 14,
    },
    account: {
      minHeight: 118,
      overflow: 'hidden',
      marginTop: 10,
      paddingVertical: 13,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 18,
      backgroundColor: theme.tint,
    },
    accountLines: {
      position: 'absolute',
      top: -1,
      right: 0,
      width: 165,
      height: 118,
    },
    accountIcon: {
      position: 'absolute',
      top: 11,
      right: 13,
      width: 26,
      height: 26,
    },
    accountNumber: {
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 27,
      lineHeight: 31,
      letterSpacing: -0.9,
    },
    accountLink: {
      marginTop: 16,
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    note: {
      marginTop: 5,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
    heading: {
      marginTop: 21,
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 20,
      lineHeight: 25,
      letterSpacing: -0.8,
    },
  });
