import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { TextField } from '@/components/text-field';
import { banks } from '@/data/banks';
import { updateNewBankAccount } from '@/data/new-bank-account';

export default function FindBankScreen() {
  const [search, setSearch] = useState('');
  const typed = search.trim().toLowerCase();
  const found = banks.filter((bank) => bank.toLowerCase().includes(typed));

  function chooseBank(bankName: string) {
    updateNewBankAccount({ bankName });
    router.push('/bank-accounts/account-number');
  }

  return (
    <FormPage
      header="Add bank account"
      title="Find your bank."
      subtitle="The live app will show our partner's supported banks."
      footer={<Button title="Back to accounts" color="blue" onPress={() => router.back()} />}>
      <TextField
        label="Search bank"
        icon="search"
        placeholder="Search by bank name"
        autoComplete="off"
        autoCorrect={false}
        returnKeyType="search"
        value={search}
        onChangeText={setSearch}
      />
      {found.map((bank) => (
        <IconCard
          key={bank}
          icon="wallet"
          title={bank}
          note="Example bank"
          color="plain"
          onPress={() => chooseBank(bank)}
        />
      ))}
      {found.length === 0 && (
        <InfoBox
          color="plain"
          title="No bank found"
          text="Check the spelling, or try another name."
        />
      )}
    </FormPage>
  );
}
