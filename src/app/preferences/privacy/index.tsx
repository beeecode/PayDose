import { router } from 'expo-router';
import { useState } from 'react';

import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { SwitchCard } from '@/components/switch-card';
import { updateSettings, useSettings } from '@/data/settings';

export default function PrivacySettingsScreen() {
  const settings = useSettings();
  const [hideAmounts, setHideAmounts] = useState(settings.hideAmounts);

  function save() {
    updateSettings({ hideAmounts });
    router.back();
  }

  return (
    <FormPage
      header="Privacy"
      headerAction={{ title: 'Save', onPress: save }}
      title="Your money stays yours."
      subtitle="Control what appears on your screen."
      footer={null}>
      <SwitchCard
        title="Hide balances"
        note="Hide your balances in the app"
        on={hideAmounts}
        onChange={setHideAmounts}
      />
      <InfoBox
        title="Good to know"
        text="This is the same as the eye on Home. Payments and receipts still show real amounts."
      />
    </FormPage>
  );
}
