import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { RiseIn } from '@/components/rise-in';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  // Make the big words smaller on narrow phones.
  const scale = Math.min(width / 390, 1);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView
        alwaysBounceVertical={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 6, paddingBottom: Math.max(insets.bottom, 16) },
        ]}>
        <View style={styles.header}>
          <Image source={require('@/assets/logo/small.svg')} style={styles.logo} />
          <Text style={styles.name} allowFontScaling={false}>
            paydose
          </Text>
          <View style={styles.sticker}>
            <Text style={styles.stickerText} allowFontScaling={false}>
              01 / THE MOVE
            </Text>
          </View>
        </View>

        <RiseIn delay={100} style={styles.fareLine}>
          <Text
            style={[styles.fare, { fontSize: 122 * scale, lineHeight: 118 * scale }]}
            allowFontScaling={false}>
            FARE
          </Text>
        </RiseIn>
        <RiseIn delay={200} style={styles.sortedLine}>
          <Text
            style={[styles.sorted, { fontSize: 109 * scale, lineHeight: 106 * scale }]}
            allowFontScaling={false}>
            SORTED.
          </Text>
        </RiseIn>

        <RiseIn delay={300} style={styles.picture}>
          <Image
            source={require('@/assets/images/fare-sorted.png')}
            style={styles.fill}
            contentFit="contain"
            transition={200}
          />
        </RiseIn>

        <RiseIn delay={400}>
          <Text style={styles.heading}>Life keeps moving.{'\n'}So should your money.</Text>
          <Text style={styles.body}>Save your transport fare before you spend your salary.</Text>
        </RiseIn>

        <View style={styles.button}>
          <Button
            title="Let's get moving"
            color="lime"
            onPress={() => router.push('/onboarding/fare-first')}
          />
        </View>

        <Pressable
          accessibilityRole="link"
          hitSlop={{ top: 8, bottom: 16, left: 24, right: 24 }}
          onPress={() => router.push('/login')}
          style={styles.login}>
          <Text style={styles.loginText}>Have an account? Log in</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.brand.blue,
  },
  content: {
    flexGrow: 1,
  },
  fill: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    paddingLeft: 24,
    paddingRight: 22,
  },
  logo: {
    width: 26,
    height: 28.34,
    marginTop: 1,
  },
  name: {
    marginLeft: 9,
    color: colors.brand.white,
    fontFamily: fonts.heading,
    fontSize: 27,
    lineHeight: 31,
    letterSpacing: -0.945,
  },
  sticker: {
    width: 116,
    height: 32,
    marginTop: 10,
    marginLeft: 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.brand.lime,
    transform: [{ rotate: '7deg' }],
  },
  stickerText: {
    color: colors.brand.ink,
    fontFamily: fonts.label,
    fontSize: 11,
    lineHeight: 13,
  },
  fareLine: {
    marginTop: 13,
    marginLeft: 19,
  },
  fare: {
    color: colors.brand.white,
    fontFamily: fonts.poster,
  },
  sortedLine: {
    marginTop: -18,
    marginLeft: 19,
  },
  sorted: {
    color: colors.brand.orange,
    fontFamily: fonts.poster,
  },
  picture: {
    flex: 1,
    minHeight: 130,
    marginTop: 4,
    marginBottom: 10,
  },
  heading: {
    marginHorizontal: 23,
    color: colors.brand.white,
    fontFamily: fonts.heading,
    fontSize: 29,
    lineHeight: 33,
    letterSpacing: -1.015,
  },
  body: {
    marginTop: 12,
    marginHorizontal: 24,
    color: colors.brand.white,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 20,
  },
  button: {
    marginTop: 27,
    marginHorizontal: 20,
  },
  login: {
    marginTop: 11,
    alignSelf: 'center',
  },
  loginText: {
    color: colors.brand.white,
    fontFamily: fonts.label,
    fontSize: 12,
    lineHeight: 14,
  },
});
