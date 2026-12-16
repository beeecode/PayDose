import { useRoute } from 'expo-router';
import { useColorScheme } from 'react-native';

import { colors } from '@/theme/colors';

export type Theme = typeof colors.light | typeof colors.dark;

// Gives the light or dark colours, following the phone's setting.
// Onboarding, sign-up and log in always stay light.
export function useTheme(): Theme {
  const screen = useRoute().name;
  const staysLight = /^(onboarding|register|login)\//.test(screen);
  const phoneIsDark = useColorScheme() === 'dark';

  return phoneIsDark && !staysLight ? colors.dark : colors.light;
}
