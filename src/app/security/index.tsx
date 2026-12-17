import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { openSupport } from '@/helpers/open-support';

export default function SecurityScreen() {
  return (
    <FormPage
      header="Security"
      title="Stay in control."
      subtitle="Manage your account security."
      footer={null}>
      <InfoBox
        title="Account access"
        text="Changes need your current password or PIN."
      />
      <IconCard
        icon="questionGrey"
        title="Account support"
        note="Get help with account access"
        color="plain"
        onPress={() => openSupport('account')}
      />
      <IconCard
        icon="eyeGrey"
        title="Privacy settings"
        note="Choose whether to show your balance"
        color="plain"
        onPress={() => router.push('/preferences/privacy')}
      />
      <IconCard
        icon="settingsGrey"
        title="Account access options"
        note="Password, PIN and devices"
        color="plain"
        onPress={() => router.push('/security/account-access')}
      />
    </FormPage>
  );
}
