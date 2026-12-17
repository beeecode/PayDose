import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { TextLink } from '@/components/text-link';
import { openOnly } from '@/helpers/open-only';

export default function LogOutScreen() {
  return (
    <FormPage
      header="Log out"
      title="See you on the move."
      subtitle="Logging out won't stop your transport plan or daily fare releases."
      footer={
        <>
          <Button title="Log out" color="blue" onPress={() => openOnly('/onboarding/welcome')} />
          <View style={styles.link}>
            <TextLink title="Stay signed in" onPress={() => router.back()} />
          </View>
        </>
      }>
      {null}
    </FormPage>
  );
}

const styles = StyleSheet.create({
  link: {
    marginBottom: 16,
  },
});
