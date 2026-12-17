import { useRoute } from 'expo-router';
import { useColorScheme } from 'react-native';

import { useSettings } from '@/data/settings';
import { colors } from '@/theme/colors';

export type Theme = typeof colors.light | typeof colors.dark;

// Gives the light or dark colours. It follows the phone until the user chooses in Preferences.
// Onboarding, sign-up and log in always stay light.
export function useTheme(): Theme {
  const screen = useRoute().name;
  const staysLight = /^(onboarding|register|login)\//.test(screen);
  const phoneIsDark = useColorScheme() === 'dark';
  const { darkMode = phoneIsDark } = useSettings();

  return darkMode && !staysLight ? colors.dark : colors.light;
}
