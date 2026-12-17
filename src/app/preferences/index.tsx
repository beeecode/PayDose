import { router } from 'expo-router';

import { AppearanceCard } from '@/components/appearance-card';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';

export default function PreferencesScreen() {
  return (
    <FormPage
      header="Preferences"
      title="Make it work for you."
      subtitle="Choose your reminders and privacy settings."
      footer={null}>
      <IconCard
        icon="bellGrey"
        title="Notification settings"
        note="Reminders and account updates"
        color="plain"
        onPress={() => router.push('/preferences/notifications')}
      />
      <IconCard
        icon="eyeGrey"
        title="Privacy settings"
        note="Choose whether to show your balance"
        color="plain"
        onPress={() => router.push('/preferences/privacy')}
      />
      <IconCard
        icon="bellGrey"
        title="Notification inbox"
        note="View your messages"
        color="plain"
        onPress={() => router.push('/notifications')}
      />
      <AppearanceCard />
    </FormPage>
  );
}
