import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DemoMenuButton } from '@/components/demo-menu-button';
import { HideAmountsButton } from '@/components/hide-amounts-button';
import { PlanProgress } from '@/components/plan-progress';
import { ProfilePicture } from '@/components/profile-picture';
import { QuickAction } from '@/components/quick-action';
import { TabStatusBar } from '@/components/tab-status-bar';
import { WavingHand } from '@/components/waving-hand';
import { useAccount } from '@/data/account';
import { useNotifications } from '@/data/notifications';
import { usePlan } from '@/data/plan';
import { formatShortDate } from '@/helpers/dates';
import { openAddMoney } from '@/helpers/open-add-money';
import { openPlan } from '@/helpers/open-plan';
import { countDays, getNextRelease, getPlanDays } from '@/helpers/plan';
import { openWithdraw } from '@/helpers/withdrawal';
import { useCountingNumber } from '@/hooks/use-counting-number';
import { useMoney } from '@/hooks/use-money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// Home for someone who has a running plan.
export function ActiveHome() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const money = useMoney();

  const account = useAccount();
  const plan = usePlan();
  // The amounts count to their new values when money moves.
  const available = useCountingNumber(account.available);
  const saved = useCountingNumber(account.saved);
  const fare = useCountingNumber(plan.todaysFare);
  const days = getPlanDays(plan);
  const hasNew = useNotifications().some(({ read }) => !read);

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.pageContent}
      bounces={false}
      overScrollMode="never">
      <TabStatusBar style="light" />

      <View style={[styles.top, { paddingTop: insets.top + 10 }]}>
        <View style={[styles.artwork, { top: insets.top - 47 }]}>
          <Image source={require('@/assets/images/home-lines.svg')} style={styles.lines} />
          <Image source={require('@/assets/images/home-shape-left.svg')} style={styles.leftShape} />
          <Image
            source={require('@/assets/images/home-shape-right.svg')}
            style={styles.rightShape}
          />
          <Image
            source={require('@/assets/images/home-shape-bottom.svg')}
            style={styles.bottomShape}
          />
        </View>

        <View style={styles.header}>
          <DemoMenuButton style={styles.greeting}>
            <View style={styles.name}>
              <Text style={styles.hello} numberOfLines={1} accessibilityRole="header">
                Hello, {account.firstName}
              </Text>
              <WavingHand size={28} />
            </View>
            <Text style={styles.smallText}>Your fare. Your future.</Text>
          </DemoMenuButton>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hasNew ? 'Notifications, new' : 'Notifications'}
            onPress={() => router.push('/notifications')}
            style={styles.circle}>
            <Image source={require('@/assets/icons/bell-duotone.svg')} style={styles.icon} />
            {hasNew && <View style={styles.newDot} />}
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Profile"
            onPress={() => router.navigate('/profile')}>
            <ProfilePicture size={44} />
          </Pressable>
        </View>

        <View style={styles.totalLabel}>
          <Image
            source={require('@/assets/icons/wallet-duotone.svg')}
            tintColor={colors.brand.white}
            style={styles.walletIcon}
          />
          <Text style={styles.totalLabelText}>Total balance</Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.total} numberOfLines={1} adjustsFontSizeToFit>
            {money(available + saved)}
          </Text>
          <View style={styles.eye}>
            <HideAmountsButton filled />
          </View>
        </View>

        <View style={styles.split}>
          <View style={styles.half}>
            <Text style={styles.halfLabel}>Available balance</Text>
            <Text style={styles.halfAmount}>{money(available)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.half}>
            <Text style={styles.halfLabel}>Saved fare</Text>
            <Text style={styles.halfAmount}>{money(saved)}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <QuickAction
            title="Add money"
            icon="plus"
            circleColor={colors.brand.orange}
            iconColor={colors.brand.ink}
            textColor={colors.brand.white}
            onPress={openAddMoney}
          />
          <QuickAction
            title="Withdraw"
            icon="arrow"
            circleColor={colors.brand.white}
            iconColor={colors.brand.blue}
            textColor={colors.brand.white}
            onPress={openWithdraw}
          />
        </View>
      </View>

      <View style={[styles.surface, { paddingBottom: insets.bottom + 90 }]}>
        <View style={styles.titleRow}>
          <Text style={styles.title} accessibilityRole="header">
            Your transport plan
          </Text>
          <Text
            style={styles.link}
            accessibilityRole="link"
            onPress={() => router.navigate('/plans')}>
            View all
          </Text>
        </View>

        <Pressable accessibilityRole="button" onPress={openPlan} style={styles.planCard}>
          <Image
            source={require('@/assets/images/plan-lines.svg')}
            tintColor={theme.link}
            style={styles.planLines}
          />
          <View style={styles.planTop}>
            <View style={styles.planText}>
              <Text style={styles.planName} numberOfLines={1}>
                {plan.name.toUpperCase()}
              </Text>
              <Text style={styles.planDays}>{countDays(days.saved)} covered</Text>
              <Text style={styles.note}>Next payday · {formatShortDate(plan.payday)}</Text>
            </View>
            <View style={styles.calendar}>
              <Image
                source={require('@/assets/icons/calendar-duotone.svg')}
                tintColor={colors.brand.white}
                style={styles.calendarIcon}
              />
              <Text style={styles.calendarNumber} allowFontScaling={false}>
                {days.saved}
              </Text>
            </View>
          </View>
          <PlanProgress small />
        </Pressable>

        {plan.todaysFare > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/plan/todays-fare')}
            style={styles.fareCard}>
            <View style={styles.busSpace}>
              <Image
                source={require('@/assets/icons/bus-duotone.svg')}
                tintColor={theme.warmText}
                style={styles.icon}
              />
            </View>
            <View style={styles.fareText}>
              <Text style={styles.fareLabel}>
                {plan.weekly ? 'This week' : 'Today'}&apos;s fare · ready
              </Text>
              <Text style={styles.fare}>{money(fare)}</Text>
            </View>
            <Image
              source={require('@/assets/icons/arrow-right.svg')}
              tintColor={theme.text}
              style={styles.icon}
            />
          </Pressable>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/plan/calendar')}
          style={styles.release}>
          <Image
            source={require('@/assets/icons/clock-outline.svg')}
            tintColor={theme.link}
            style={styles.clock}
          />
          <View style={styles.releaseText}>
            <Text style={styles.releaseTitle}>Next fare release</Text>
            <Text style={styles.note}>{getNextRelease(plan)}</Text>
          </View>
          <Image
            source={require('@/assets/icons/arrow-right.svg')}
            tintColor={theme.muted}
            style={styles.clock}
          />
        </Pressable>
      </View>
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    page: {
      backgroundColor: colors.brand.blue,
    },
    pageContent: {
      flexGrow: 1,
    },

    // The blue part
    top: {
      overflow: 'hidden',
      paddingBottom: 37,
      paddingHorizontal: 20,
    },
    artwork: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      left: 0,
    },
    lines: {
      position: 'absolute',
      top: 98,
      right: 0,
      width: 230,
      height: 225,
    },
    leftShape: {
      position: 'absolute',
      top: 134,
      left: -100,
      width: 120,
      height: 130,
    },
    rightShape: {
      position: 'absolute',
      top: 82,
      right: 0,
      width: 110.4,
      height: 119.6,
    },
    bottomShape: {
      position: 'absolute',
      top: 300,
      right: 24,
      width: 96,
      height: 104,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    greeting: {
      flex: 1,
      gap: 3,
    },
    name: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },
    hello: {
      flexShrink: 1,
      color: colors.brand.white,
      fontFamily: fonts.heading,
      fontSize: 24,
      lineHeight: 30,
    },
    smallText: {
      color: colors.brand.white,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 16,
    },
    circle: {
      width: 44,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 22,
      backgroundColor: colors.brand.deepBlue,
    },
    newDot: {
      position: 'absolute',
      top: 9,
      right: 10,
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.brand.orange,
    },
    icon: {
      width: 28,
      height: 28,
    },
    totalLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'center',
      gap: 4,
      minHeight: 32,
      marginTop: 38,
      paddingLeft: 9,
      paddingRight: 20,
      borderRadius: 16,
      backgroundColor: colors.brand.deepBlue,
    },
    walletIcon: {
      width: 26,
      height: 26,
    },
    totalLabelText: {
      color: colors.brand.white,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    totalRow: {
      minHeight: 49,
      justifyContent: 'center',
      marginTop: 9,
    },
    // Leaves room for the eye.
    total: {
      marginHorizontal: 58,
      color: colors.brand.white,
      fontFamily: fonts.number,
      fontSize: 40,
      lineHeight: 49,
      textAlign: 'center',
      fontVariant: ['tabular-nums'],
    },
    eye: {
      position: 'absolute',
      right: 11,
    },
    split: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 19,
    },
    half: {
      flex: 1,
      alignItems: 'center',
      gap: 3,
    },
    halfLabel: {
      color: colors.brand.white,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    halfAmount: {
      color: colors.brand.white,
      fontFamily: fonts.number,
      fontSize: 22,
      lineHeight: 27,
      fontVariant: ['tabular-nums'],
    },
    divider: {
      width: 1,
      height: 45,
      backgroundColor: colors.brand.softBlue,
    },
    actions: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 21,
    },

    // The rounded part
    surface: {
      flexGrow: 1,
      marginTop: -32,
      paddingTop: 21,
      paddingHorizontal: 20,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      backgroundColor: theme.background,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    title: {
      flexShrink: 1,
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 19,
      lineHeight: 23,
    },
    link: {
      paddingVertical: 8,
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 15,
    },
    planCard: {
      overflow: 'hidden',
      gap: 4,
      marginTop: 8,
      paddingTop: 13,
      paddingBottom: 11,
      paddingHorizontal: 15,
      borderRadius: 22,
      backgroundColor: theme.activeTint,
    },
    planLines: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: 190,
      height: 132,
    },
    planTop: {
      flexDirection: 'row',
      gap: 12,
    },
    planText: {
      flex: 1,
    },
    planName: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 13,
    },
    planDays: {
      marginTop: 8,
      marginBottom: 12,
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 23,
      lineHeight: 29,
    },
    calendar: {
      width: 73,
      height: 63,
      alignItems: 'center',
      paddingTop: 10,
      borderRadius: 17,
      backgroundColor: colors.brand.blue,
    },
    calendarIcon: {
      width: 40,
      height: 40,
    },
    calendarNumber: {
      position: 'absolute',
      top: 40,
      color: colors.brand.white,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    fareCard: {
      minHeight: 83,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      marginTop: 12,
      paddingHorizontal: 12,
      borderRadius: 20,
      backgroundColor: theme.warm,
    },
    busSpace: {
      width: 47,
      alignItems: 'center',
    },
    fareText: {
      flex: 1,
      gap: 4,
    },
    fareLabel: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    fare: {
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 24,
      lineHeight: 30,
      fontVariant: ['tabular-nums'],
    },
    release: {
      minHeight: 49,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 9,
      paddingHorizontal: 1,
    },
    clock: {
      width: 25,
      height: 25,
    },
    releaseText: {
      flex: 1,
      gap: 2,
    },
    releaseTitle: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
  });
