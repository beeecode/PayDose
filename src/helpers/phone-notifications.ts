import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import type { Notification } from '@/data/notifications';
import { getSettings } from '@/data/settings';
import { toNaira } from '@/helpers/money';
import { getNotificationInfo } from '@/helpers/notifications';

// The demo also runs in a web browser, which has no phone notifications.
const isWeb = Platform.OS === 'web';

// Show our notifications even while the app is open.
if (!isWeb) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

// Phone banners start with an emoji. The inbox keeps its own icons.
const emojis: Record<Notification['kind'], string> = {
  fareReady: '🚌',
  weeklyFareReady: '🚌',
  deposit: '💰',
  withdrawalSent: '🏦',
  withdrawalFailed: '⚠️',
  moneyReturned: '↩️',
  planEnded: '🎉',
};

// 'ask' means the phone has not asked the user yet.
export async function getNotificationPermission() {
  if (isWeb) return 'ask';
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return 'on';
  return status === 'denied' ? 'off' : 'ask';
}

// Shows the phone's own question. Android needs a channel first.
export async function askForNotifications() {
  if (isWeb) return;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'PayDose updates',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  await Notifications.requestPermissionsAsync();
}

// Shows an inbox notification on the phone too, if the user allowed it.
export async function showOnPhone(notification: Notification) {
  if ((await getNotificationPermission()) !== 'on') return;

  // Hidden amounts stay hidden on the lock screen.
  const money = getSettings().hideAmounts ? '••••••' : toNaira(notification.amount);
  const { title, note } = getNotificationInfo(notification, money);
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `${emojis[notification.kind]} ${title}`,
      body: note,
      data: { id: notification.id },
    },
    trigger: null,
  });
}

// Tapping a notification on the phone opens its details in the app.
export function useOpenTappedNotification() {
  useEffect(() => {
    if (isWeb) return;

    function open(response: Notifications.NotificationResponse | null) {
      const id = response?.notification.request.content.data?.id;
      if (typeof id === 'string') {
        router.push({ pathname: '/notifications/details', params: { id } });
      }
    }

    // Also when the tap opened the app.
    Notifications.getLastNotificationResponseAsync().then(open);
    const subscription = Notifications.addNotificationResponseReceivedListener(open);
    return () => subscription.remove();
  }, []);
}
