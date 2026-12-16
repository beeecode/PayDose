import { router } from 'expo-router';

import { OnboardingPage } from '@/components/onboarding-page';
import { colors } from '@/theme/colors';

export default function MoveEasyScreen() {
  return (
    <OnboardingPage
      step={3}
      background={colors.brand.blue}
      textColor="light"
      title="MOVE EASY."
      picture={require('@/assets/images/move-easy.png')}
      // Push the cut side of the car just off the screen.
      picturePosition="right"
      pictureStyle={{ marginTop: 2, marginRight: -11 }}
      text="Withdraw to your own verified bank account."
      buttonTitle="Create account"
      onNext={() => router.push('/register/phone-number')}
    />
  );
}
