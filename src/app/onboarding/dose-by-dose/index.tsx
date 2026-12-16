import { router } from 'expo-router';

import { OnboardingPage } from '@/components/onboarding-page';
import { colors } from '@/theme/colors';

export default function DoseByDoseScreen() {
  return (
    <OnboardingPage
      step={2}
      background={colors.brand.softBlue}
      textColor="dark"
      title="DOSE BY DOSE."
      picture={require('@/assets/images/dose-by-dose.png')}
      pictureStyle={{ marginTop: 16 }}
      text="Get your daily fare in your wallet on travel days."
      buttonTitle="Next"
      onNext={() => router.push('/onboarding/move-easy')}
    />
  );
}
