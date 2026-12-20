import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PillButton } from '@/components/pill-button';
import { SwitchCard } from '@/components/switch-card';
import { updateSettings, useSettings } from '@/data/settings';
import { askForNotifications, getNotificationPermission } from '@/helpers/phone-notifications';

export default function NotificationSettingsScreen() {
  const settings = useSettings();
  const [fareReminders, setFareReminders] = useState(settings.fareReminders);
  // Whether the phone may show PayDose notifications.
  const [permission, setPermission] = useState('on');

  useEffect(() => {
    getNotificationPermission().then(setPermission);
  }, []);

  async function turnOn() {
    await askForNotifications();
    setPermission(await getNotificationPermission());
  }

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
      {permission !== 'on' && (
        <>
          <InfoBox
            color="warm"
            title="Phone notifications are off"
            text="You'll still see every update in the notification inbox."
          />
          <View style={styles.button}>
            {permission === 'ask' ? (
              <PillButton title="Turn on phone notifications" color="blue" onPress={turnOn} />
            ) : (
              <PillButton
                title="Open phone settings"
                color="blue"
                onPress={() => Linking.openSettings()}
              />
            )}
          </View>
        </>
      )}
    </FormPage>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
  },
});
