import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { getNow } from '@/data/demo-day';
import { markAllRead, type Notification, useNotifications } from '@/data/notifications';
import { startOfDay } from '@/helpers/dates';
import { getNotificationInfo } from '@/helpers/notifications';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Splits the list into today and earlier.
function getGroups(notifications: Notification[]) {
  const today = startOfDay(getNow());
  return [
    { heading: 'TODAY', items: notifications.filter(({ date }) => date >= today) },
    { heading: 'EARLIER', items: notifications.filter(({ date }) => date < today) },
  ].filter(({ items }) => items.length > 0);
}

export default function NotificationsScreen() {
  const styles = getStyles(useTheme());
  const money = useMoney();
  const notifications = useNotifications();
  const hasNew = notifications.some(({ read }) => !read);

  if (notifications.length === 0) {
    return (
      <FormPage header="Notifications" footer={null}>
        <View style={styles.empty}>
          <EmptyState
            icon="bell"
            title="No notifications yet"
            message="Your fare reminders and account updates will appear here."
          />
        </View>
      </FormPage>
    );
  }

  return (
    <FormPage
      header="Notifications"
      headerAction={hasNew ? { title: 'Mark all read', onPress: markAllRead } : undefined}
      title={hasNew ? "You're in the loop." : 'All caught up.'}
      subtitle={
        hasNew
          ? 'Transport reminders and transaction updates.'
          : 'You can still view read notifications.'
      }
      footer={null}>
      {getGroups(notifications).map(({ heading, items }) => (
        <View key={heading} style={styles.group}>
          <Text style={styles.heading}>{heading}</Text>
          {items.map((item) => {
            const { icon, title, note } = getNotificationInfo(item, money(item.amount));
            return (
              <IconCard
                key={item.id}
                icon={icon}
                title={title}
                note={item.read ? note : `New · ${note}`}
                color={item.read ? 'plain' : 'highlight'}
                onPress={() =>
                  router.push({ pathname: '/notifications/details', params: { id: item.id } })
                }
              />
            );
          })}
        </View>
      ))}
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    group: {
      gap: 16,
    },
    heading: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
    empty: {
      marginTop: 46,
    },
  });
