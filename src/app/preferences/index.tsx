import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { SwitchCard } from '@/components/switch-card';
import { updateSettings } from '@/data/settings';
import { useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';

export default function PreferencesScreen() {
  // Follows the phone until the user turns it on or off here.
  const isDark = useTheme() === colors.dark;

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
      <SwitchCard
        title="Dark mode"
        note="Changes the app's colours straight away"
        on={isDark}
        onChange={(on) => updateSettings({ darkMode: on })}
      />
    </FormPage>
  );
}
