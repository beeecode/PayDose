import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';

export default function AccountSettingsScreen() {
  return (
    <FormPage
      header="Account settings"
      title="Make it yours."
      subtitle="See your details and verified bank accounts."
      footer={null}>
      <IconCard
        icon="personGrey"
        title="Personal information"
        note="Profile and contact details"
        color="plain"
        onPress={() => router.push('/account-settings/personal-information')}
      />
      <IconCard
        icon="walletGrey"
        title="Verified bank accounts"
        note="Manage your saved bank accounts"
        color="plain"
        onPress={() => router.push('/bank-accounts')}
      />
      <IconCard
        icon="lockGrey"
        title="Identity verification"
        note="Check your ID verification status"
        color="plain"
        onPress={() => router.push('/account-settings/identity-status')}
      />
    </FormPage>
  );
}
