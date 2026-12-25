import { getAccount, updateAccount } from '@/data/account';
import { getDemoChoices, updateDemoChoices } from '@/data/demo-choices';
import { addNotification } from '@/data/notifications';
import { getPlan, updatePlan } from '@/data/plan';
import { addTransaction, changeStatus } from '@/data/transactions';
import { getWithdrawal } from '@/data/withdrawal';

function wait(seconds: number) {
  return new Promise((done) => setTimeout(done, seconds * 1000));
}

// Takes the money from the wallet, then pretends to send it to the bank.
// The demo menu decides what happens. It continues when the user leaves the page.
export async function sendWithdrawal() {
  const { amount, bankAccount } = getWithdrawal();
  const { todaysFare, lastReleasedDay } = getPlan();
  const result = getDemoChoices().withdrawal;
  updateDemoChoices({ withdrawal: 'succeeds' });

  // The latest released fare is used first.
  const usedFare = Math.min(amount, todaysFare);
  updateAccount({ available: getAccount().available - amount });
  updatePlan({ todaysFare: todaysFare - usedFare });

  const id = addTransaction({ kind: 'withdrawal', amount, bankAccount, status: 'sending' });
  await wait(3);

  if (result === 'succeeds') {
    changeStatus(id, 'sent');
    addNotification({ kind: 'withdrawalSent', amount, transactionId: id });
    return;
  }

  changeStatus(id, 'pending');
  await wait(5);

  if (result === 'slow') {
    changeStatus(id, 'sent');
    addNotification({ kind: 'withdrawalSent', amount, transactionId: id });
    return;
  }

  changeStatus(id, 'failed');
  addNotification({ kind: 'withdrawalFailed', amount, transactionId: id });
  await wait(4);

  // The money goes back to where it came from.
  const plan = getPlan();
  updateAccount({ available: getAccount().available + amount });
  if (plan.active && plan.lastReleasedDay === lastReleasedDay) {
    updatePlan({ todaysFare: plan.todaysFare + usedFare });
  }
  changeStatus(id, 'returned');
  addNotification({ kind: 'moneyReturned', amount, transactionId: id });
}
