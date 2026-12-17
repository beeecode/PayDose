import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Keyboard, type TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { TextField } from '@/components/text-field';
import { updateAccount } from '@/data/account';
import { isEmail } from '@/helpers/contact';

export default function YourDetailsScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [showErrors, setShowErrors] = useState(false);

  const lastNameInput = useRef<TextInputInstance>(null);
  const emailInput = useRef<TextInputInstance>(null);

  const firstNameError = firstName.trim() ? '' : 'Enter your first name.';
  const lastNameError = lastName.trim() ? '' : 'Enter your last name.';
  const emailError = isEmail(email.trim()) ? '' : 'Enter an email like tobi@example.com.';

  function next() {
    Keyboard.dismiss();

    if (firstNameError || lastNameError || emailError) {
      setShowErrors(true);
    } else {
      updateAccount({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
      });
      router.push({ pathname: '/register/email-code', params: { email: email.trim() } });
    }
  }

  return (
    <FormPage
      header="Create account"
      step={3}
      title="Your details"
      subtitle="Use the name on your ID."
      footer={<Button title="Continue" color="blue" onPress={next} />}>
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
        error={showErrors ? firstNameError : ''}
      />
      <TextField
        inputRef={lastNameInput}
        label="Last name"
        icon="person"
        placeholder="Adewale"
        autoComplete="family-name"
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailInput.current?.focus()}
        value={lastName}
        onChangeText={setLastName}
        error={showErrors ? lastNameError : ''}
      />
      <TextField
        inputRef={emailInput}
        label="Email address"
        icon="email"
        placeholder="tobi@example.com"
        keyboardType="email-address"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        value={email}
        onChangeText={setEmail}
        error={showErrors ? emailError : ''}
      />
    </FormPage>
  );
}
