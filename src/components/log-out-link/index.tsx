import { StyleSheet, View } from 'react-native';

import { TextLink } from '@/components/text-link';
import { openOnly } from '@/helpers/open-only';

// The "Log out" link under the main button.
export function LogOutLink() {
  return (
    <View style={styles.space}>
      <TextLink title="Log out" onPress={() => openOnly('/onboarding/welcome')} />
    </View>
  );
}

const styles = StyleSheet.create({
  space: {
    marginBottom: 16,
  },
});
