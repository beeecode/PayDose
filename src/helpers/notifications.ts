import { router } from 'expo-router';

import type { IconCardIcon } from '@/components/icon-card';
import type { Notification } from '@/data/notifications';
import { getTransactions } from '@/data/transactions';
import { formatTime } from '@/helpers/dates';
import { openTransaction } from '@/helpers/transactions';

type NotificationInfo = {
  icon: IconCardIcon;
  title: string;
  // The small text in the list.
  note: string;
  // The coloured card on the details page.
  color: 'orange' | 'green' | 'blue';
  label: string;
  status: string;
  message: string;
};

// The words of a notification. The money is already written, like ₦2,000.
export function getNotificationInfo(
  { kind, amount, date }: Notification,
  money: string,
): NotificationInfo {
  switch (kind) {
    case 'fareReady':
      return {
        icon: 'calendar',
        title: 'Your daily fare is ready',
        note: `${money} released at ${formatTime(date)}`,
        color: 'orange',
        label: 'DAILY FARE',
        status: 'Added to your wallet',
        message: `${money} was added to your wallet in this demo.`,
      };
    case 'weeklyFareReady':
      return {
        icon: 'calendar',
        title: 'Your weekly fare is ready',
        note: `${money} released at ${formatTime(date)}`,
        color: 'orange',
        label: 'WEEKLY FARE',
        status: 'Added to your wallet',
        message: `${money} for the rest of the week was added to your wallet in this demo.`,
      };
    case 'deposit':
      return {
        icon: 'plus',
        title: 'Deposit confirmed',
        note: `${money} added to your wallet`,
        color: 'green',
        label: 'DEPOSIT',
        status: 'Added to your wallet',
        message: `Your ${money} deposit is confirmed in this demo.`,
      };
    case 'withdrawalSent':
      return {
        icon: 'send',
        title: 'Withdrawal confirmed',
        note: `${money} sent to your bank`,
        color: 'blue',
        label: 'WITHDRAWAL',
        status: 'Transfer confirmed',
        message: `Your ${money} withdrawal is confirmed in this demo.`,
      };
    case 'withdrawalFailed':
      return {
        icon: 'warning',
        title: 'Withdrawal failed',
        note: `${money} was not sent`,
        color: 'orange',
        label: 'WITHDRAWAL',
        status: 'Transfer not confirmed',
        message: `Your ${money} withdrawal failed. The money will return to your wallet.`,
      };
    case 'moneyReturned':
      return {
        icon: 'check',
        title: 'Money returned',
        note: `${money} is back in your wallet`,
        color: 'green',
        label: 'WITHDRAWAL',
        status: 'Back in your wallet',
        message: `Your ${money} withdrawal was not completed, so the money came back.`,
      };
    case 'planEnded':
      return {
        icon: 'check',
        title: 'Your plan has ended',
        note: amount > 0 ? `${money} left over` : 'Nothing was left over',
        color: 'green',
        label: 'LEFTOVER FARE',
        status: amount > 0 ? 'Available in your wallet' : 'Nothing was left over',
        message: 'All your scheduled fares were released. You can start a new plan.',
      };
  }
}

// Opens the transaction or the plan that the notification is about.
export function openNotificationSubject({ transactionId }: Notification) {
  const transaction = getTransactions().find(({ id }) => id === transactionId);

  if (transaction) {
    openTransaction(transaction);
  } else {
    router.push('/plan/completed');
  }
}
