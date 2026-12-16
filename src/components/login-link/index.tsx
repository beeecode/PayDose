import { router } from 'expo-router';

import { TextLink } from '@/components/text-link';

// The "Log in" link under the main button.
export function LoginLink() {
  return <TextLink title="Have an account? Log in" onPress={() => router.push('/login')} />;
}
