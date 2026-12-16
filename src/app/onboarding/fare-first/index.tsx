import { router } from 'expo-router';

import { OnboardingPage } from '@/components/onboarding-page';
import { colors } from '@/theme/colors';

export default function FareFirstScreen() {
  return (
    <OnboardingPage
      step={1}
      background={colors.brand.orange}
      textColor="dark"
      title="FARE FIRST."
      picture={require('@/assets/images/fare-first.png')}
      text="Keep your transport money safe from everyday spending."
      buttonTitle="Next"
      onNext={() => router.push('/onboarding/dose-by-dose')}
    />
  );
}
