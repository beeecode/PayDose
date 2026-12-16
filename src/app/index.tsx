import { Redirect } from 'expo-router';

// The app starts here and goes to the splash screen.
export default function Index() {
  return <Redirect href="/onboarding/splash" />;
}
