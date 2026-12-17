import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { DetailList } from '@/components/detail-list';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { TextLink } from '@/components/text-link';
import { useAccount } from '@/data/account';
import { usePlan } from '@/data/plan';
import { useTransactions } from '@/data/transactions';
import { openSupport } from '@/helpers/open-support';
import { useMoney } from '@/hooks/use-money';

export default function CloseAccountScreen() {
  const { available, saved } = useAccount();
  const { active, name } = usePlan();
  const money = useMoney();
  const pending = useTransactions().filter(
    ({ status }) => status === 'sending' || status === 'pending',
  );

  return (
    <FormPage
      header="Close account"
      title="Before you go."
      subtitle="Check your remaining money and pending transactions before closing your account."
      footer={
        <>
          <Button title="Contact support" color="blue" onPress={() => openSupport('closing')} />
          <View style={styles.link}>
            <TextLink title="Back to legal" onPress={() => router.back()} />
          </View>
        </>
      }>
      <View style={styles.details}>
        <DetailList
          look="boxes"
          details={[
            { label: 'Available balance', value: money(available) },
            { label: 'Saved fare', value: money(saved) },
            { label: 'Active plan', value: active ? name : 'None' },
            { label: 'Pending withdrawals', value: String(pending.length) },
          ]}
        />
      </View>
      <InfoBox
        color="warm"
        title="Your remaining money"
        text="Account closure follows our partner's rules and legal requirements."
      />
      <InfoBox title="Account records" text="Save any transaction records you need." />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  details: {
    gap: 8,
  },
  link: {
    marginBottom: 16,
  },
});
