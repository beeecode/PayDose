import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActiveWallet } from '@/components/active-wallet';
import { BalanceCard } from '@/components/balance-card';
import { Button } from '@/components/button';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { TabPage } from '@/components/tab-page';
import { TabTitle } from '@/components/tab-title';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { useTransactions } from '@/data/transactions';
import { toNaira } from '@/helpers/money';
import { openAddMoney } from '@/helpers/open-add-money';
import { getReceiptStatus } from '@/helpers/receipt-status';
import { openTransaction } from '@/helpers/transactions';
import { openWithdraw, useLatestWithdrawal } from '@/helpers/withdrawal';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// The design depends on whether the user has a running plan.
// Without one, nothing is saved.
export default function WalletScreen() {
  const { depositReady, available } = useAccount();
  const { active } = usePlan();
  const withdrawal = useLatestWithdrawal();
  const deposit = useTransactions().find(({ kind }) => kind === 'deposit');
  const styles = getStyles(useTheme());
  const hasMoney = available > 0;

  if (active) return <ActiveWallet />;

  return (
    <TabPage>
      <TabTitle label="MONEY IN MOTION" title="YOUR WALLET." />

      <View style={styles.content}>
        <BalanceCard
          label="TOTAL BALANCE"
          amount={available}
          note={`Available ${toNaira(available)} · Saved ₦0`}>
          <View style={[styles.bar, hasMoney && styles.fullBar]} />
          {hasMoney && <Text style={styles.barNote}>100% available · 0% saved</Text>}
        </BalanceCard>

        {withdrawal && (
          <IconCard
            icon="send"
            title="Latest withdrawal"
            note={`${toNaira(withdrawal.amount)} · ${getReceiptStatus(withdrawal.status).title}`}
            color="plain"
            onPress={() => openTransaction(withdrawal)}
          />
        )}

        {hasMoney ? (
          <>
            {deposit && (
              <IconCard
                icon="check"
                title="Latest deposit"
                note={`${toNaira(deposit.amount)} · Confirmed demo`}
                color="plain"
                onPress={() => openTransaction(deposit)}
              />
            )}
            <IconCard
              icon="plus"
              title="Add more money"
              note="Deposit account"
              color="plain"
              onPress={openAddMoney}
            />
            <IconCard
              icon="send"
              title="Withdraw"
              note="To your own bank account"
              color="plain"
              onPress={openWithdraw}
            />
            <InfoBox
              color="warm"
              title="Protect your fare"
              text="Set up your first transport plan."
            />
            <Button
              title="Create transport plan"
              color="blue"
              small
              onPress={() => router.push('/create-plan/name')}
            />
          </>
        ) : (
          <>
            <IconCard
              icon="wallet"
              title="Deposit account"
              note={depositReady ? 'Account ready · demo' : 'Not ready yet'}
              color="plain"
              onPress={openAddMoney}
            />
            <InfoBox
              title="Your next move"
              text={
                depositReady
                  ? 'Add money before starting a transport plan.'
                  : 'Finish setting up your deposit account, then add money.'
              }
            />
            <Button title="Add money" color="blue" small onPress={openAddMoney} />
          </>
        )}
      </View>
    </TabPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      gap: 16,
      marginTop: 33,
    },
    bar: {
      height: 10,
      marginTop: 14,
      borderRadius: 5,
      backgroundColor: theme.emptyBar,
    },
    fullBar: {
      backgroundColor: theme.accent,
    },
    barNote: {
      marginTop: 6,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 11,
      lineHeight: 14,
    },
  });
