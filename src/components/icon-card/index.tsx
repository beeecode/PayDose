import { Image } from 'expo-image';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { RollingText } from '@/components/rolling-text';
import { usePressSpring } from '@/hooks/use-press-spring';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export const iconCardIcons = {
  lock: require('@/assets/icons/lock-duotone.svg'),
  wallet: require('@/assets/icons/wallet-duotone.svg'),
  calendar: require('@/assets/icons/calendar-duotone.svg'),
  share: require('@/assets/icons/share-duotone.svg'),
  check: require('@/assets/icons/check-duotone.svg'),
  plus: require('@/assets/icons/plus-duotone.svg'),
  send: require('@/assets/icons/arrow-right-up-duotone.svg'),
  settings: require('@/assets/icons/settings-duotone.svg'),
  activity: require('@/assets/icons/activity-duotone.svg'),
  clock: require('@/assets/icons/clock-duotone.svg'),
  warning: require('@/assets/icons/warning-duotone.svg'),
  bell: require('@/assets/icons/bell-duotone.svg'),
  // Grey icons, for Profile and its pages.
  personGrey: require('@/assets/icons/person-line.svg'),
  walletGrey: require('@/assets/icons/wallet-line.svg'),
  lockGrey: require('@/assets/icons/lock-line.svg'),
  logOutGrey: require('@/assets/icons/log-out.svg'),
  bellGrey: require('@/assets/icons/bell-duotone.svg'),
  eyeGrey: require('@/assets/icons/eye-line.svg'),
  settingsGrey: require('@/assets/icons/settings-line.svg'),
  questionGrey: require('@/assets/icons/question-line.svg'),
  chartGrey: require('@/assets/icons/chart-line.svg'),
  clockGrey: require('@/assets/icons/clock-line.svg'),
  calendarGrey: require('@/assets/icons/calendar-line.svg'),
  warningGrey: require('@/assets/icons/warning-line.svg'),
};

export type IconCardIcon = keyof typeof iconCardIcons;

type Props = {
  icon: IconCardIcon;
  title: string;
  note?: string;
  // Chosen is for the picked card in a list. Highlight is for a card that needs attention.
  color: 'warm' | 'plain' | 'tint' | 'chosen' | 'highlight';
  end?: 'arrow' | 'tick' | 'none';
  // Shows money at the end, instead of the arrow. It is green when it starts with +.
  amount?: string;
  // Rolls the note in when it changes. Only for a note that fits on one line.
  rollNote?: boolean;
  onPress?: () => void;
};

// A card with an icon. The arrow means it opens another screen.
// While pressed, the card shrinks a little and the icon pops.
export function IconCard({
  icon,
  title,
  note,
  color,
  end = 'arrow',
  amount,
  rollNote,
  onPress,
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const press = usePressSpring();
  const iconTurn = press.progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-8deg'],
  });

  function getIconColor() {
    if (icon === 'check' || icon === 'plus') return theme.success;
    if (icon === 'warning') return theme.warmText;
    return icon.endsWith('Grey') ? theme.muted : theme.link;
  }

  const content = (
    <>
      <Animated.View
        style={[
          styles.iconSpace,
          { transform: [{ scale: press.scaleTo(1.12) }, { rotate: iconTurn }] },
        ]}>
        <Image
          source={iconCardIcons[icon]}
          tintColor={getIconColor()}
          style={styles.icon}
        />
      </Animated.View>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        {note && rollNote && <RollingText text={note} lineHeight={17} style={styles.note} />}
        {note && !rollNote && <Text style={styles.note}>{note}</Text>}
      </View>
    </>
  );

  if (!onPress) {
    return <View style={[styles.card, styles[color]]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: color === 'chosen' }}
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}>
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.card,
            styles[color],
            pressed && styles.pressed,
            { transform: [{ scale: press.scaleTo(0.98) }] },
          ]}>
          {content}
          {amount && (
            <Text style={[styles.amount, amount.startsWith('+') && styles.moneyIn]}>
              {amount}
            </Text>
          )}
          {end === 'arrow' && !amount && (
            <Image
              source={require('@/assets/icons/arrow-right.svg')}
              tintColor={theme.muted}
              style={styles.end}
            />
          )}
          {end === 'tick' && (
            <Image
              source={require('@/assets/icons/tick.svg')}
              tintColor={theme.success}
              style={styles.end}
            />
          )}
        </Animated.View>
      )}
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      padding: 10,
      borderRadius: 18,
    },
    warm: {
      backgroundColor: theme.warm,
    },
    plain: {
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
    },
    tint: {
      backgroundColor: theme.tint,
    },
    // The border is thicker, so the space inside is smaller.
    chosen: {
      padding: 9.5,
      borderWidth: 1.5,
      borderColor: theme.link,
      backgroundColor: theme.tint,
    },
    highlight: {
      borderWidth: 1,
      borderColor: theme.accent,
      backgroundColor: theme.warm,
    },
    pressed: {
      opacity: 0.7,
    },
    iconSpace: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    icon: {
      width: 28,
      height: 28,
    },
    text: {
      flex: 1,
      gap: 3,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 17,
    },
    note: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    amount: {
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 14,
      lineHeight: 17,
      letterSpacing: -0.35,
    },
    moneyIn: {
      color: theme.success,
    },
    end: {
      width: 20,
      height: 20,
      marginRight: 8,
    },
  });
