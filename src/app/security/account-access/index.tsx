import { type Href, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { OptionRow } from '@/components/option-row';
import { type SecurityTopic, securityTopics } from '@/data/security-topics';

const topics = Object.keys(securityTopics) as SecurityTopic[];

const options: { title: string; page: Href }[] = [
  { title: 'Change password', page: '/security/current-password' },
  { title: 'Change PIN', page: '/security/current-pin' },
  ...topics.map((topic) => ({
    title: securityTopics[topic].option,
    page: { pathname: '/security/information', params: { topic } } as const,
  })),
];

export default function AccountAccessScreen() {
  return (
    <FormPage
      header="Security"
      title="Account access."
      subtitle="Choose a security option. Some only give information in this demo."
      footer={null}>
      <View style={styles.options}>
        {options.map(({ title, page }) => (
          <OptionRow key={title} title={title} onPress={() => router.push(page)} />
        ))}
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  options: {
    gap: 8,
  },
});
