import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DetailList } from '@/components/detail-list';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PillButton } from '@/components/pill-button';
import { getAccount } from '@/data/account';
import { hideNumber } from '@/helpers/bank-account';

export default function BankAccountDetailsScreen() {
  // The place of the account in the saved list.
  const { place } = useLocalSearchParams<{ place: string }>();
  const { firstName, lastName } = getAccount();
  // Keeps the account on this page after it is removed.
  const [account] = useState(() => getAccount().bankAccounts[Number(place)]);

  return (
    <FormPage
      header="Bank account"
      title="Account details."
      subtitle="Verified bank details · demo"
      footer={null}>
      <DetailList
        look="boxes"
        details={[
          { label: 'Account holder', value: `${firstName} ${lastName}` },
          { label: 'Bank', value: account.bankName },
          { label: 'Account number', value: hideNumber(account.number) },
        ]}
      />
      <InfoBox
        title="Remove account"
        text="Removing this bank account won't cancel pending transfers."
      />
      <View style={styles.button}>
        <PillButton
          title="Remove saved account"
          color="red"
          onPress={() => router.push({ pathname: '/bank-accounts/remove', params: { place } })}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    marginTop: 3,
  },
});
