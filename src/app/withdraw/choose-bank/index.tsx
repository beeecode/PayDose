import { router } from 'expo-router';
import { useState } from 'react';

import NoBankAccountScreen from '@/app/withdraw/no-bank-account';
import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { ReviewWithdrawalSheet } from '@/components/review-withdrawal-sheet';
import { useAccount } from '@/data/account';
import { updateWithdrawal } from '@/data/withdrawal';
import { hideNumber } from '@/helpers/bank-account';

export default function ChooseBankScreen() {
  const { firstName, lastName, bankAccounts } = useAccount();
  const [picked, setPicked] = useState(bankAccounts[0]);
  const [reviewing, setReviewing] = useState(false);

  // If the picked account was removed, use the first one.
  const chosen = bankAccounts.includes(picked) ? picked : bankAccounts[0];

  function enterPin() {
    setReviewing(false);
    updateWithdrawal({ bankAccount: chosen });
    router.push('/withdraw/pin');
  }

  // The user can remove every account while this page is open.
  if (!chosen) return <NoBankAccountScreen />;

  return (
    <>
      <FormPage
        header="Choose account"
        step={2}
        steps={4}
        title="Choose your bank."
        subtitle="Withdraw only to your own verified bank account."
        footer={<Button title="Continue" color="blue" onPress={() => setReviewing(true)} />}>
        {bankAccounts.map((account) => (
          <IconCard
            key={account.bankName + account.number}
            icon="check"
            title={account.bankName}
            note={`${firstName} ${lastName} · ${hideNumber(account.number)} · Verified`}
            color={account === chosen ? 'chosen' : 'plain'}
            end="none"
            onPress={() => setPicked(account)}
          />
        ))}
        <IconCard
          icon="plus"
          title="Add another account"
          note="Verify the account first"
          color="plain"
          onPress={() => router.push('/bank-accounts/find-bank')}
        />
        <IconCard
          icon="settings"
          title="Manage bank accounts"
          note="View or remove bank accounts"
          color="plain"
          onPress={() => router.push('/bank-accounts')}
        />
      </FormPage>

      <ReviewWithdrawalSheet
        visible={reviewing}
        bankAccount={chosen}
        onConfirm={enterPin}
        onClose={() => setReviewing(false)}
      />
    </>
  );
}
