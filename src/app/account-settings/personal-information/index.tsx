import { StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { GenderChoice } from '@/components/gender-choice';
import { InfoBox } from '@/components/info-box';
import { PillButton } from '@/components/pill-button';
import { updateAccount, useAccount } from '@/data/account';
import { hideEmail, hidePhone } from '@/helpers/contact';
import { openSupport } from '@/helpers/open-support';

export default function PersonalInformationScreen() {
  const { firstName, lastName, phone, email, gender } = useAccount();

  return (
    <FormPage
      header="Personal information"
      title="Your details."
      subtitle="Your profile · demo"
      footer={null}>
      <InfoBox title="Account name" text={`${firstName} ${lastName}`} />
      <InfoBox title="Phone number" text={hidePhone(phone)} />
      <InfoBox title="Email" text={hideEmail(email)} />
      <GenderChoice
        gender={gender}
        onChange={(newGender) => updateAccount({ gender: newGender })}
      />
      <InfoBox
        color="warm"
        title="Why can't I edit my name?"
        text="Your name was checked against your NIN, so it stays the same."
      />
      <View style={styles.button}>
        <PillButton
          title="Contact support"
          color="blue"
          icon="question"
          onPress={() => openSupport('account')}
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
