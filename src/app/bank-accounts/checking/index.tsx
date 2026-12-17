import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { BankAccountSheet } from '@/components/bank-account-sheet';
import { InfoBox } from '@/components/info-box';
import { ProgressList } from '@/components/progress-list';
import { StatusPage } from '@/components/status-page';
import { getAccount, updateAccount } from '@/data/account';
import { getNewBankAccount } from '@/data/new-bank-account';
import { useIsWithdrawing } from '@/hooks/use-is-withdrawing';

// In the demo, every account number passes except this one.
const WRONG_NUMBER = '0000000000';
const CHECK_TIME = 3000;

export default function CheckingBankScreen() {
  const withdrawing = useIsWithdrawing();
  const [newAccount] = useState(getNewBankAccount);
  const [verified, setVerified] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  // Pretends to wait for our partner.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (newAccount.number === WRONG_NUMBER) {
        router.replace('/bank-accounts/name-mismatch');
      } else {
        setVerified(true);
        setSheetOpen(true);
      }
    }, CHECK_TIME);

    return () => clearTimeout(timer);
  }, [newAccount]);

  function save() {
    // Stops a quick second tap from saving the account twice.
    if (saved) return;

    // The new account goes first, so it is already chosen for the withdrawal.
    updateAccount({ bankAccounts: [newAccount, ...getAccount().bankAccounts] });
    setSaved(true);
  }

  function continueWithdrawal() {
    setSheetOpen(false);
    router.dismissTo('/withdraw');
    router.push('/withdraw/choose-bank');
  }

  function manageAccounts() {
    if (withdrawing) {
      continueWithdrawal();
      router.push('/bank-accounts');
    } else {
      setSheetOpen(false);
      router.dismissTo('/bank-accounts');
    }
  }

  function close() {
    if (!saved) {
      setSheetOpen(false);
      router.back();
    } else if (withdrawing) {
      continueWithdrawal();
    } else {
      manageAccounts();
    }
  }

  return (
    <>
      <StatusPage header="Verify account" label="IN PROGRESS · DEMO" title="Checking your bank">
        <ProgressList
          steps={[
            { title: 'Account details sent', note: 'Demo account check', state: 'done' },
            {
              title: 'Checking your name',
              note: verified ? 'Confirmed' : 'Waiting for confirmation',
              state: verified ? 'done' : 'now',
            },
            {
              title: 'Account verified',
              note: verified ? 'Confirmed' : 'Not confirmed yet',
              state: verified ? 'done' : 'later',
            },
          ]}
        />
        <InfoBox
          color="warm"
          title="Please note"
          text="No money is sent during this check."
        />
      </StatusPage>

      <BankAccountSheet
        visible={sheetOpen}
        account={newAccount}
        saved={saved}
        onSave={save}
        onContinue={withdrawing ? continueWithdrawal : undefined}
        onManage={manageAccounts}
        onClose={close}
      />
    </>
  );
}
