import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { PillButton } from '@/components/pill-button';
import { openSupport } from '@/helpers/open-support';

export default function HelpScreen() {
  return (
    <FormPage
      header="Help & support"
      title="We're here for you."
      subtitle="Find answers or report an issue."
      footer={null}>
      <IconCard
        icon="questionGrey"
        title="How PayDose works"
        note="See how saved fare works"
        color="plain"
        onPress={() => router.push('/help/questions')}
      />
      <IconCard
        icon="walletGrey"
        title="Withdrawal or deposit issue"
        note="Report a transaction problem"
        color="plain"
        onPress={() => openSupport('transaction')}
      />
      <IconCard
        icon="personGrey"
        title="Account help"
        note="Get help with your account"
        color="plain"
        onPress={() => openSupport('account')}
      />
      <IconCard
        icon="chartGrey"
        title="My support requests"
        note="Track your requests"
        color="plain"
        onPress={() => router.push('/help/requests')}
      />
      <View style={styles.button}>
        <PillButton
          title="Contact support"
          color="blue"
          icon="question"
          onPress={() => openSupport('other')}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
  },
});
