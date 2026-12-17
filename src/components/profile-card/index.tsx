import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAccount } from '@/data/account';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// The blue card with the user's name. It opens their details.
export function ProfileCard() {
  const { firstName, lastName } = useAccount();
  const initials = `${firstName[0]}${lastName[0]}`.toUpperCase();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/account-settings/personal-information')}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.avatar}>
        <Text style={styles.initials} allowFontScaling={false}>
          {initials}
        </Text>
      </View>
      <View style={styles.text}>
        <Text style={styles.name}>
          {firstName} {lastName}
        </Text>
        <Text style={styles.note}>Personal account · Demo</Text>
        <View style={styles.linkRow}>
          <Text style={styles.link}>Manage profile</Text>
          <Image
            source={require('@/assets/icons/arrow-right-up-dark.svg')}
            tintColor={colors.brand.white}
            style={styles.arrow}
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 104,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 17,
    paddingHorizontal: 14,
    borderRadius: 24,
    backgroundColor: colors.brand.blue,
  },
  pressed: {
    opacity: 0.8,
  },
  avatar: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    backgroundColor: colors.brand.orange,
  },
  initials: {
    color: colors.brand.ink,
    fontFamily: fonts.label,
    fontSize: 22,
    lineHeight: 27,
  },
  text: {
    flex: 1,
  },
  name: {
    color: colors.brand.white,
    fontFamily: fonts.heading,
    fontSize: 20,
    lineHeight: 25,
    letterSpacing: -0.5,
  },
  note: {
    marginTop: 4,
    color: colors.brand.white,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 15,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  link: {
    color: colors.brand.white,
    fontFamily: fonts.label,
    fontSize: 12,
    lineHeight: 15,
  },
  arrow: {
    width: 16,
    height: 16,
  },
});
