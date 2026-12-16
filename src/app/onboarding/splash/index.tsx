import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AccessibilityInfo, Animated, Easing, StyleSheet, Text, useAnimatedValue, View } from 'react-native';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

export default function SplashScreen() {
  // Both values go from 0 (start) to 1 (finished).
  const join = useAnimatedValue(0);
  const reveal = useAnimatedValue(0);

  async function playAnimation() {
    // Skip the movement if the user turned on Reduce Motion.
    const reduceMotion = await AccessibilityInfo.isReduceMotionEnabled();
    const duration = reduceMotion ? 0 : 350;

    const finish = (value: Animated.Value) =>
      Animated.timing(value, {
        toValue: 1,
        duration,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      });

    Animated.sequence([
      Animated.delay(200),
      finish(join),
      Animated.delay(200),
      finish(reveal),
      Animated.delay(600),
    ]).start(({ finished }) => {
      if (finished) {
        router.replace('/onboarding/welcome');
      }
    });
  }

  const topHalfX = join.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] });
  const bottomHalfX = join.interpolate({ inputRange: [0, 1], outputRange: [50, 0] });
  const logoY = reveal.interpolate({ inputRange: [0, 1], outputRange: [45, 0] });
  const taglineY = reveal.interpolate({ inputRange: [0, 1], outputRange: [22, 0] });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Animated.View style={[styles.logo, { transform: [{ translateY: logoY }] }]}>
        <Animated.View style={{ transform: [{ translateX: topHalfX }] }}>
          <Image source={require('@/assets/logo/top.svg')} style={styles.logoHalf} />
        </Animated.View>
        <Animated.View style={{ transform: [{ translateX: bottomHalfX }] }}>
          <Image
            source={require('@/assets/logo/bottom.svg')}
            style={styles.logoHalf}
            onLoadEnd={playAnimation}
          />
        </Animated.View>
      </Animated.View>

      <Animated.View style={{ opacity: reveal }}>
        <Text style={styles.name} allowFontScaling={false}>
          paydose
        </Text>
      </Animated.View>
      <Animated.View style={{ opacity: reveal, transform: [{ translateY: taglineY }] }}>
        <Text style={styles.tagline}>One payday. Every day covered.</Text>
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: reveal }]}>
        <Text style={styles.footerText}>YOUR FARE. YOUR FUTURE.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 58,
    backgroundColor: colors.brand.blue,
  },
  logo: {
    gap: 11.76,
    marginBottom: 16,
  },
  logoHalf: {
    width: 124,
    height: 61.62,
  },
  name: {
    color: colors.brand.white,
    fontFamily: fonts.logo,
    fontSize: 48,
    lineHeight: 59,
  },
  tagline: {
    marginTop: 8,
    color: colors.brand.white,
    fontFamily: fonts.label,
    fontSize: 15,
    lineHeight: 18,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 53,
  },
  footerText: {
    color: colors.brand.softBlue,
    fontFamily: fonts.label,
    fontSize: 11,
    lineHeight: 13,
  },
});
