import { Image, type ImageContentPosition, type ImageSource } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { LoginLink } from '@/components/login-link';
import { RiseIn } from '@/components/rise-in';
import { useEntrance } from '@/hooks/use-entrance';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

type Props = {
  step: 1 | 2 | 3;
  background: string;
  textColor: 'dark' | 'light';
  title: string;
  picture: ImageSource;
  picturePosition?: ImageContentPosition;
  pictureStyle?: ViewStyle;
  text: string;
  buttonTitle: string;
  onNext: () => void;
};

const looks = {
  dark: {
    text: colors.brand.ink,
    emptyBar: colors.brand.white,
    backButton: 'white',
  },
  light: {
    text: colors.brand.white,
    emptyBar: colors.brand.fadedWhite,
    backButton: 'dark',
  },
} as const;

// The layout shared by the "Discover PayDose" screens.
export function OnboardingPage({
  step,
  background,
  textColor,
  title,
  picture,
  picturePosition,
  pictureStyle,
  text,
  buttonTitle,
  onNext,
}: Props) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const barProgress = useEntrance(250);
  const look = looks[textColor];
  const barFill = [styles.barFill, { backgroundColor: look.text }];

  // Make the big title smaller on narrow phones.
  const scale = Math.min(width / 390, 1);

  return (
    <View style={[styles.screen, { backgroundColor: background }]}>
      <StatusBar style={textColor} />

      <ScrollView
        alwaysBounceVertical={false}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 3 }]}>
        <View style={styles.header}>
          <BackButton color={look.backButton} />
          <Text style={[styles.headerText, { color: look.text }]}>Discover PayDose</Text>
          <Pressable
            accessibilityRole="button"
            hitSlop={14}
            onPress={() => router.push('/register/phone-number')}>
            <Text style={[styles.skip, { color: look.text }]}>Skip</Text>
          </Pressable>
        </View>

        <View
          style={styles.bars}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={`Step ${step} of 3`}>
          {[1, 2, 3].map((bar) => (
            <View key={bar} style={[styles.bar, { backgroundColor: look.emptyBar }]}>
              {bar < step && <View style={barFill} />}
              {bar === step && (
                <Animated.View style={[barFill, { transform: [{ scaleX: barProgress }] }]} />
              )}
            </View>
          ))}
        </View>

        <RiseIn delay={100}>
          <Text
            style={[
              styles.title,
              { color: look.text, fontSize: 62 * scale, lineHeight: 62 * scale },
            ]}
            allowFontScaling={false}>
            {title}
          </Text>
        </RiseIn>

        <RiseIn delay={200} style={[styles.picture, pictureStyle]}>
          <Image
            source={picture}
            style={styles.fill}
            contentFit="contain"
            contentPosition={picturePosition}
            transition={200}
          />
        </RiseIn>

        <View style={[styles.panel, { paddingBottom: insets.bottom + 12 }]}>
          <RiseIn delay={300} style={styles.panelText}>
            <Text style={styles.text}>{text}</Text>
          </RiseIn>

          <Button title={buttonTitle} color="dark" onPress={onNext} />

          <View style={styles.login}>
            <LoginLink />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  fill: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerText: {
    flex: 1,
    marginLeft: 13,
    fontFamily: fonts.label,
    fontSize: 15,
    lineHeight: 18,
  },
  skip: {
    fontFamily: fonts.label,
    fontSize: 13,
    lineHeight: 16,
  },
  bars: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 14,
    marginHorizontal: 20,
  },
  bar: {
    flex: 1,
    height: 5,
    overflow: 'hidden',
    borderRadius: 2.5,
  },
  barFill: {
    flex: 1,
    transformOrigin: 'left',
  },
  title: {
    marginTop: 27,
    marginHorizontal: 20,
    fontFamily: fonts.poster,
  },
  picture: {
    flex: 1,
    minHeight: 130,
    marginTop: 43,
    marginBottom: 2,
  },
  panel: {
    paddingTop: 28,
    paddingHorizontal: 20,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.brand.white,
  },
  panelText: {
    minHeight: 143,
    paddingHorizontal: 4,
    paddingBottom: 24,
  },
  text: {
    color: colors.brand.ink,
    fontFamily: fonts.heading,
    fontSize: 23,
    lineHeight: 29,
    letterSpacing: -0.55,
  },
  login: {
    marginTop: 16,
  },
});
