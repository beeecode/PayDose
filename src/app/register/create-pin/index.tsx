import { NewPinPage } from '@/components/new-pin-page';
import { updateAccount } from '@/data/account';
import { resetActivityFilter } from '@/data/activity-filter';
import { resetDemoChoices } from '@/data/demo-choices';
import { resetDemoDay } from '@/data/demo-day';
import { resetFinishedPlans } from '@/data/finished-plans';
import { resetNewPlan } from '@/data/new-plan';
import { resetNotifications } from '@/data/notifications';
import { resetPlan } from '@/data/plan';
import { resetSettings } from '@/data/settings';
import { resetSupportRequests } from '@/data/support-requests';
import { resetTransactions } from '@/data/transactions';
import { openOnly } from '@/helpers/open-only';

export default function CreatePinScreen() {
  // A new person starts with no money, plan or history.
  function createAccount(pin: string) {
    updateAccount({
      pin,
      verified: false,
      depositReady: false,
      bankAccounts: [],
      available: 0,
      saved: 0,
    });
    resetNewPlan();
    resetPlan();
    resetFinishedPlans();
    resetTransactions();
    resetActivityFilter();
    resetNotifications();
    resetSettings();
    resetSupportRequests();
    resetDemoDay();
    resetDemoChoices();
    openOnly('/register/account-created');
  }

  return (
    <NewPinPage
      header="Create account"
      step={6}
      title="Your money. Your PIN."
      subtitle="Choose a 4-digit PIN to approve withdrawals and secure actions."
      buttonTitle="Create my account"
      onDone={createAccount}
    />
  );
}
