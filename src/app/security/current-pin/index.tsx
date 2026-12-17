import { router } from 'expo-router';

import { PinPage } from '@/components/pin-page';

export default function CurrentPinScreen() {
  // Replaces this page, so Back goes to the security options.
  function next() {
    router.replace('/security/new-pin');
  }

  return (
    <PinPage
      header="Security"
      title="Change PIN."
      subtitle="First, enter the PIN you use now."
      button="Continue"
      onCorrectPin={next}
    />
  );
}
