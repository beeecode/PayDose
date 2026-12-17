import { router } from 'expo-router';
import { useState } from 'react';

import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { SwitchCard } from '@/components/switch-card';
import { updateSettings, useSettings } from '@/data/settings';

export default function NotificationSettingsScreen() {
  const settings = useSettings();
  const [fareReminders, setFareReminders] = useState(settings.fareReminders);

  function save() {
    updateSettings({ fareReminders });
    router.back();
  }

  return (
    <FormPage
      header="Notifications"
      headerAction={{ title: 'Save', onPress: save }}
      title="Choose your updates."
      subtitle="Choose which optional updates to receive."
      footer={null}>
      <SwitchCard
        title="Daily fare reminders"
        note="Tells you when today's fare is ready"
        on={fareReminders}
        onChange={setFareReminders}
      />
      <InfoBox
        title="Important account updates"
        text="Updates about deposits, withdrawals and your plan always stay on."
      />
    </FormPage>
  );
}
