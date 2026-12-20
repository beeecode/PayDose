import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Sheet } from '@/components/sheet';
import { getSettings, updateSettings } from '@/data/settings';
import { askForNotifications, getNotificationPermission } from '@/helpers/phone-notifications';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Explains notifications before the phone asks. It opens once, after the first plan starts.
export function NotificationsSheet() {
  const styles = getStyles(useTheme());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getSettings().askedForNotifications) return;
    getNotificationPermission().then((permission) => setVisible(permission === 'ask'));
  }, []);

  function close() {
    updateSettings({ askedForNotifications: true });
    setVisible(false);
  }

  async function turnOn() {
    close();
    await askForNotifications();
  }

  return (
    <Sheet visible={visible} title="Get fare reminders" onClose={close}>
      <Text style={styles.message}>
        We&apos;ll tell you when today&apos;s fare is ready, and when money comes in or goes out.
      </Text>
      <View style={styles.box}>
        <Text style={styles.small}>You can turn fare reminders off in Preferences.</Text>
      </View>
      <View style={styles.buttons}>
        <Button title="Turn on notifications" color="blue" small onPress={turnOn} />
        <Button title="Not now" color="pale" small onPress={close} />
      </View>
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    message: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
    },
    box: {
      marginVertical: 20,
      padding: 12,
      borderRadius: 12,
      backgroundColor: theme.raised,
    },
    small: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    buttons: {
      gap: 10,
    },
  });
