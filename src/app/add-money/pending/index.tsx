import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { SuccessSheet } from '@/components/success-sheet';
import { getAccount, updateAccount } from '@/data/account';
import { getDemoChoices, updateDemoChoices } from '@/data/demo-choices';
import { useNewPlan } from '@/data/new-plan';
import { addNotification } from '@/data/notifications';
import { addTransaction } from '@/data/transactions';
import { toNaira } from '@/helpers/money';
import { openOnly } from '@/helpers/open-only';
import { openSaveFare } from '@/helpers/open-save-fare';

// In the demo, every deposit is this amount.
const DEPOSIT = 50000;
const BANK_TIME = 5000;

export default function DepositPendingScreen() {
  const { waitingForMoney } = useNewPlan();
  const [confirmed, setConfirmed] = useState(false);
  const [depositId, setDepositId] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  // Pretends to wait for the bank, then adds the money.
  // The demo menu can make the deposit late instead.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (getDemoChoices().deposit === 'late') {
        updateDemoChoices({ deposit: 'arrives' });
        router.replace('/add-money/delayed');
        return;
      }

      updateAccount({ available: getAccount().available + DEPOSIT });
      const transactionId = addTransaction({ kind: 'deposit', amount: DEPOSIT });
      addNotification({ kind: 'deposit', amount: DEPOSIT, transactionId });
      setDepositId(transactionId);
      setConfirmed(true);
      setSheetOpen(true);
    }, BANK_TIME);

    return () => clearTimeout(timer);
  }, []);

  function goToWallet() {
    setSheetOpen(false);
    openOnly('/wallet');
  }

  function viewDeposit() {
    goToWallet();
    router.push({ pathname: '/transaction', params: { id: depositId } });
  }

  function continuePlan() {
    goToWallet();
    openSaveFare();
  }

  return (
    <>
      <StatusPage label="IN PROGRESS · DEMO" title="Deposit pending">
        <ProgressList
          steps={[
            { title: 'Transfer started', note: 'Demo deposit', state: 'done' },
            {
              title: 'Bank confirmation',
              note: confirmed ? 'Confirmed' : 'Waiting for confirmation',
              state: confirmed ? 'done' : 'now',
            },
            {
              title: 'Money added to wallet',
              note: confirmed ? 'Done' : 'Not confirmed yet',
              state: confirmed ? 'done' : 'later',
            },
          ]}
        />
        <InfoBox color="warm" title="Please note" text="Don't send the money again." />
        <Button title="Go to wallet" color="blue" small onPress={goToWallet} />
      </StatusPage>

      <SuccessSheet
        visible={sheetOpen}
        title="Money received"
        message="Your money is available in your wallet."
        details={[
          { label: 'Deposit amount', value: toNaira(DEPOSIT) },
          { label: 'Status', value: 'Confirmed' },
          { label: 'Destination', value: 'Available balance', important: true },
        ]}
        note="You can use this money for your transport plan. This is only a demo."
        onBack={goToWallet}>
        {waitingForMoney ? (
          <View style={styles.buttons}>
            <Button title="Continue my plan" color="blue" small onPress={continuePlan} />
            <Button title="Go to wallet" color="pale" small onPress={goToWallet} />
          </View>
        ) : (
          <View style={styles.row}>
            <View style={styles.half}>
              <Button title="View deposit" color="blue" small onPress={viewDeposit} />
            </View>
            <View style={styles.half}>
              <Button title="Done" color="pale" small onPress={goToWallet} />
            </View>
          </View>
        )}
      </SuccessSheet>
    </>
  );
}

const styles = StyleSheet.create({
  buttons: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  half: {
    flex: 1,
  },
});
