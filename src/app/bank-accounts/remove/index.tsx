import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { TextLink } from '@/components/text-link';
import { getAccount, updateAccount } from '@/data/account';
import { hideNumber } from '@/helpers/bank-account';

export default function RemoveBankAccountScreen() {
  const { place } = useLocalSearchParams<{ place: string }>();
  // Keeps the account on this page after it is removed.
  const [account] = useState(() => getAccount().bankAccounts[Number(place)]);

  function remove() {
    const { bankAccounts } = getAccount();
    updateAccount({ bankAccounts: bankAccounts.filter((saved) => saved !== account) });
    router.dismissTo('/bank-accounts');
  }

  return (
    <FormPage
      header="Remove account"
      title="Remove this account?"
      subtitle="You can verify and add it again."
      footer={
        <>
          <Button title="Remove account" color="blue" onPress={remove} />
          <View style={styles.link}>
            <TextLink title="Keep account" onPress={() => router.back()} />
          </View>
        </>
      }>
      <InfoBox
        color="warm"
        title={`${account.bankName} · ${hideNumber(account.number)}`}
        text="Pending transfers are not affected."
      />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  link: {
    marginBottom: 16,
  },
});
