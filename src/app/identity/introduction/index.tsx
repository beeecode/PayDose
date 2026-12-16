import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { TextLink } from '@/components/text-link';
import { openOnly } from '@/helpers/open-only';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

export default function IdentityIntroductionScreen() {
  return (
    <FormPage
      header="Account verification"
      title="Make it yours."
      subtitle="Verify your identity to start using PayDose."
      footer={
        <>
          <Button
            title="Verify identity"
            color="blue"
            onPress={() => router.push('/identity/nin')}
          />
          <View style={styles.logOut}>
            <TextLink title="Log out" onPress={() => openOnly('/onboarding/welcome')} />
          </View>
        </>
      }>
      <View style={styles.card}>
        <Image source={require('@/assets/images/card-lines.svg')} style={styles.lines} />
        <Text style={styles.cardText}>YOUR MONEY.{'\n'}YOUR IDENTITY.</Text>
        <Image
          source={require('@/assets/icons/lock-duotone.svg')}
          tintColor={colors.brand.softBlue}
          style={styles.lock}
        />
      </View>

      <InfoBox
        title="Before you start"
        text="Have your 11-digit NIN ready. We use it to check your name. This is a demo, so please do not type your real NIN."
      />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 145,
    overflow: 'hidden',
    paddingVertical: 19,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: colors.brand.blue,
  },
  lines: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 175,
    height: 145,
  },
  cardText: {
    color: colors.brand.white,
    fontFamily: fonts.poster,
    fontSize: 30,
    lineHeight: 33,
  },
  lock: {
    position: 'absolute',
    top: 56,
    right: 35,
    width: 28,
    height: 28,
  },
  logOut: {
    marginBottom: 16,
  },
});
