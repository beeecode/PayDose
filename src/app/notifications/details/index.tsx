import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { iconCardIcons } from '@/components/icon-card';
import { PillButton } from '@/components/pill-button';
import { markRead, useNotifications } from '@/data/notifications';
import { getNotificationInfo, openNotificationSubject } from '@/helpers/notifications';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// The colours of the card. They are the same in light and dark mode.
const looks = {
  orange: {
    background: 'linear-gradient(to right, #FFF1D6, #FFAD42)',
    text: colors.brand.ink,
    icon: colors.light.warmText,
  },
  green: {
    background: 'linear-gradient(to right, #EFFCCF, #D4F49A)',
    text: colors.brand.ink,
    icon: colors.light.success,
  },
  blue: {
    background: 'linear-gradient(160deg, #3157DE, #1734A6)',
    text: colors.brand.white,
    icon: colors.brand.white,
  },
};

export default function NotificationDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const styles = getStyles(useTheme());
  const money = useMoney();
  const notification = useNotifications().find((item) => item.id === id);

  useEffect(() => {
    markRead(id);
  }, [id]);

  if (!notification) return null;

  const amount = money(notification.amount);
  const { icon, title, color, label, status, message } = getNotificationInfo(notification, amount);
  const look = looks[color];

  return (
    <FormPage header="Notification" footer={null}>
      <View style={[styles.card, { backgroundImage: look.background }]}>
        <View style={styles.cardText}>
          <Text style={[styles.label, { color: look.text }]}>{label}</Text>
          <Text style={[styles.amount, { color: look.text }]}>{amount}</Text>
          <Text style={[styles.status, { color: look.text }]}>{status}</Text>
        </View>
        <Image source={iconCardIcons[icon]} tintColor={look.icon} style={styles.icon} />
      </View>

      <Text style={styles.title} accessibilityRole="header">
        {title}.
      </Text>
      <Text style={styles.message}>{message}</Text>

      <View style={styles.button}>
        <PillButton
          title="View details"
          color="blue"
          onPress={() => openNotificationSubject(notification)}
        />
      </View>
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      minHeight: 146,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingLeft: 18,
      paddingRight: 34,
      borderRadius: 22,
    },
    cardText: {
      flex: 1,
      paddingVertical: 18,
    },
    label: {
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 15,
    },
    amount: {
      marginTop: 8,
      fontFamily: fonts.number,
      fontSize: 32,
      lineHeight: 40,
    },
    status: {
      marginTop: 22,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 17,
    },
    icon: {
      width: 48,
      height: 48,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 24,
      lineHeight: 30,
      letterSpacing: -0.8,
    },
    message: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 15,
      lineHeight: 23,
    },
    button: {
      alignSelf: 'flex-start',
      marginTop: 4,
    },
  });
