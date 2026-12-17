import { router } from 'expo-router';

import { Button } from '@/components/button';
import { ProblemPage } from '@/components/problem-page';
import { useAccount } from '@/data/account';
import { openSupport } from '@/helpers/open-support';
import { useIsWithdrawing } from '@/hooks/use-is-withdrawing';

export default function BankNameMismatchScreen() {
  const hasSavedAccount = useAccount().bankAccounts.length > 0;
  const withdrawing = useIsWithdrawing();

  return (
    <ProblemPage
      header="Verify account"
      title="Bank names don't match"
      message="Your bank account name doesn't match your verified name."
      nextStep="Use your own bank account. Contact support if your name differs for a valid reason.">
      <Button
        title="Try another account"
        color="blue"
        small
        onPress={() => router.dismissTo('/bank-accounts/find-bank')}
      />
      {hasSavedAccount && withdrawing && (
        <Button
          title="Choose saved account"
          color="pale"
          small
          onPress={() => router.dismissTo('/withdraw/choose-bank')}
        />
      )}
      <Button title="Get help" color="pale" small onPress={() => openSupport('bank')} />
    </ProblemPage>
  );
}
