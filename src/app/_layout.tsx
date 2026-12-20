import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { useOpenTappedNotification } from '@/helpers/phone-notifications';
import { fontFiles } from '@/theme/fonts';

// Keep the phone's launch screen open until the fonts are ready.
SplashScreen.preventAutoHideAsync();

// Wraps every screen in the app.
export default function RootLayout() {
  const [loaded, error] = useFonts(fontFiles);
  const ready = loaded || error;
  useOpenTappedNotification();

  useEffect(() => {
    if (ready) {
      SplashScreen.hide();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen
        name="onboarding/welcome/index"
        options={{ animation: 'fade', animationDuration: 200 }}
      />
    </Stack>
  );
}
