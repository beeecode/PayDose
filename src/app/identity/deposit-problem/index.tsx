import { Button } from '@/components/button';
import { ProblemPage } from '@/components/problem-page';
import { openOnly } from '@/helpers/open-only';
import { openSupport } from '@/helpers/open-support';

export default function DepositProblemScreen() {
  function checkAgain() {
    openOnly({ pathname: '/identity/deposit-account', params: { again: 'yes' } });
  }

  return (
    <ProblemPage
      title="Deposit account not ready"
      message="Your deposit account isn't ready yet."
      nextStep="Don't send money until the account is ready. Check again or contact support.">
      <Button title="Check again" color="blue" small onPress={checkAgain} />
      <Button title="Contact support" color="pale" small onPress={() => openSupport('bank')} />
      <Button title="Go to Home" color="pale" small onPress={() => openOnly('/home')} />
    </ProblemPage>
  );
}
