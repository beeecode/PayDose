import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { PillButton } from '@/components/pill-button';
import { type SecurityTopic, securityTopics } from '@/data/security-topics';
import { openSupport } from '@/helpers/open-support';

// One page for every security topic that only gives information.
export default function SecurityInformationScreen() {
  const { topic } = useLocalSearchParams<{ topic: SecurityTopic }>();
  const { title, text, boxTitle, boxText } = securityTopics[topic];

  return (
    <FormPage header="Security" title={title} subtitle={text} footer={null}>
      <InfoBox title={boxTitle} text={boxText} />
      <View style={styles.buttons}>
        <PillButton
          title="Contact account support"
          color="blue"
          icon="question"
          onPress={() => openSupport('account')}
        />
        {topic === 'recovery' && (
          <PillButton
            title="Recover account"
            color="blue"
            onPress={() => router.push('/login/forgot-password')}
          />
        )}
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  buttons: {
    alignItems: 'flex-start',
    gap: 16,
  },
});
