import { useRef, useState } from 'react';
import { Keyboard, type TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { TextField } from '@/components/text-field';
import { updateAccount, useAccount } from '@/data/account';
import { openOnly } from '@/helpers/open-only';

export default function ChangeNameScreen() {
  const account = useAccount();
  const [firstName, setFirstName] = useState(account.firstName);
  const [lastName, setLastName] = useState(account.lastName);
  const lastNameInput = useRef<TextInputInstance>(null);

  const firstNameError = firstName.trim() ? '' : 'Enter your first name.';
  const lastNameError = lastName.trim() ? '' : 'Enter your last name.';

  function saveName() {
    Keyboard.dismiss();

    if (!firstNameError && !lastNameError) {
      updateAccount({ firstName: firstName.trim(), lastName: lastName.trim() });
      openOnly('/identity/nin');
    }
  }

  return (
    <FormPage
      header="Account verification"
      title="Change your name."
      subtitle="Use the name on your ID."
      footer={<Button title="Save and try again" color="blue" onPress={saveName} />}>
      <TextField
        label="First name"
        icon="person"
        placeholder="Tobi"
        autoComplete="given-name"
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => lastNameInput.current?.focus()}
        value={firstName}
        onChangeText={setFirstName}
        error={firstNameError}
      />
      <TextField
        inputRef={lastNameInput}
        label="Last name"
        icon="person"
        placeholder="Adewale"
        autoComplete="family-name"
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="done"
        value={lastName}
        onChangeText={setLastName}
        error={lastNameError}
      />
    </FormPage>
  );
}
