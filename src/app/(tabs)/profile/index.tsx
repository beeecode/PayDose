import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { IconCard } from '@/components/icon-card';
import { ProfileCard } from '@/components/profile-card';
import { TabPage } from '@/components/tab-page';
import { TabTitle } from '@/components/tab-title';
import { useAccount } from '@/data/account';

export default function ProfileScreen() {
  const { firstName } = useAccount();

  return (
    <TabPage>
      <TabTitle label="YOUR MONEY. YOUR RULES." title={`HEY, ${firstName.toUpperCase()}.`} />

      <View style={styles.rows}>
        <ProfileCard />
        <IconCard
          icon="personGrey"
          title="Account & bank details"
          note="Your details and bank accounts"
          color="plain"
          onPress={() => router.push('/account-settings')}
        />
        <IconCard
          icon="lockGrey"
          title="Security"
          note="Keep your account safe"
          color="plain"
          onPress={() => router.push('/security')}
        />
        <IconCard
          icon="settingsGrey"
          title="Preferences"
          note="Notifications and privacy"
          color="plain"
          onPress={() => router.push('/preferences')}
        />
        <IconCard
          icon="questionGrey"
          title="Help & support"
          note="Get help with PayDose"
          color="plain"
          onPress={() => router.push('/help')}
        />
        <IconCard
          icon="chartGrey"
          title="Terms & account"
          note="Terms, privacy and account closure"
          color="plain"
          onPress={() => router.push('/legal')}
        />
        <IconCard
          icon="logOutGrey"
          title="Log out"
          color="highlight"
          onPress={() => router.push('/log-out')}
        />
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  rows: {
    gap: 16,
    marginTop: 27,
  },
});
