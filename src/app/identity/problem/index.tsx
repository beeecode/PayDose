import { router } from 'expo-router';

import { Button } from '@/components/button';
import { LogOutLink } from '@/components/log-out-link';
import { ProblemPage } from '@/components/problem-page';
import { useAccount } from '@/data/account';
import { openOnly } from '@/helpers/open-only';
import { openSupport } from '@/helpers/open-support';

export default function IdentityProblemScreen() {
  const { firstName, lastName } = useAccount();

  return (
    <ProblemPage
      title="Check your identity details"
      message={`This NIN does not match the name ${firstName} ${lastName}.`}
      nextStep="Check your NIN and the spelling of your name, then try again. Get help if it still does not work."
      footer={<LogOutLink />}>
      <Button title="Try again" color="blue" small onPress={() => openOnly('/identity/nin')} />
      <Button
        title="Change my name"
        color="pale"
        small
        onPress={() => router.push('/identity/change-name')}
      />
      <Button title="Get help" color="pale" small onPress={() => openSupport('identity')} />
    </ProblemPage>
  );
}
