import { router } from 'expo-router';

import { Button } from '@/components/button';
import { InfoBox } from '@/components/info-box';
import { ProblemPage } from '@/components/problem-page';

export default function NoBankAccountScreen() {
  return (
    <ProblemPage
      header="Choose account"
      icon="blueWallet"
      title="No bank account added"
      message="Add and verify your own bank account before withdrawing.">
      <InfoBox
        color="plain"
        title="Own accounts only"
        text="Our partner must confirm the account belongs to you."
      />
      <Button
        title="Add bank account"
        color="blue"
        small
        onPress={() => router.push('/bank-accounts/find-bank')}
      />
    </ProblemPage>
  );
}
