import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { useAccount } from '@/data/account';
import { hideNumber } from '@/helpers/bank-account';

export default function BankAccountsScreen() {
  const { firstName, lastName, bankAccounts } = useAccount();

  return (
    <FormPage
      header="Bank accounts"
      title="Your own accounts."
      subtitle="Withdraw only to your own verified accounts."
      footer={null}>
      {bankAccounts.map((account, place) => (
        <IconCard
          key={account.bankName + account.number}
          icon="check"
          title={account.bankName}
          note={`${hideNumber(account.number)} · ${firstName} ${lastName} · Verified`}
          color="plain"
          onPress={() => router.push({ pathname: '/bank-accounts/details', params: { place } })}
        />
      ))}
      <IconCard
        icon="plus"
        title="Add bank account"
        note={bankAccounts.length > 0 ? 'Add another bank account' : 'You have no saved account'}
        color="plain"
        onPress={() => router.push('/bank-accounts/find-bank')}
      />
    </FormPage>
  );
}
