import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';

export default function LegalScreen() {
  return (
    <FormPage
      header="Legal & account"
      title="Know your rights."
      subtitle="Review terms and account options."
      footer={null}>
      <IconCard
        icon="chartGrey"
        title="Terms of service"
        note="Partner terms not final"
        color="plain"
        onPress={() => router.push('/legal/terms')}
      />
      <IconCard
        icon="lockGrey"
        title="Privacy notice"
        note="How we use your data and your rights"
        color="plain"
        onPress={() => router.push('/legal/privacy')}
      />
      <IconCard
        icon="warningGrey"
        title="Account closure"
        note="Review the process"
        color="warm"
        onPress={() => router.push('/legal/close-account')}
      />
    </FormPage>
  );
}
