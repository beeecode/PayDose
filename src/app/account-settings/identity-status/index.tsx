import { StyleSheet, View } from 'react-native';

import { DetailList } from '@/components/detail-list';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { useAccount } from '@/data/account';
import { hideNumber } from '@/helpers/bank-account';

// Only verified people can open this page.
export default function IdentityStatusScreen() {
  const { firstName, lastName, nin } = useAccount();

  return (
    <FormPage
      header="Identity verification"
      title="Your verification."
      subtitle="Our partner checks your identity."
      footer={null}>
      <InfoBox
        title="Verification status"
        text="Your identity is verified. This is only a demo, so no real check was made."
      />
      <View style={styles.details}>
        <DetailList
          look="boxes"
          details={[
            { label: 'Status', value: 'Verified', color: 'green' },
            { label: 'Name', value: `${firstName} ${lastName}` },
            { label: 'NIN', value: hideNumber(nin) },
          ]}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  details: {
    gap: 8,
  },
});
