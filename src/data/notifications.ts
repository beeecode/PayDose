import { getNow } from '@/data/demo-day';
import { createStore } from '@/data/store';
import { showOnPhone } from '@/helpers/phone-notifications';

export type NotificationKind =
  | 'fareReady'
  | 'weeklyFareReady'
  | 'deposit'
  | 'withdrawalSent'
  | 'withdrawalFailed'
  | 'moneyReturned'
  | 'planEnded';

export type Notification = {
  id: string;
  kind: NotificationKind;
  // Money in naira.
  amount: number;
  date: Date;
  read: boolean;
  // Empty when it is about a plan.
  transactionId?: string;
};

// The newest one is first.
const notifications = createStore({ list: [] as Notification[] });

export const useNotifications = () => notifications.use().list;
export const resetNotifications = notifications.reset;

// The date is now, unless another one is given. It also shows on the phone.
export function addNotification(
  details: Omit<Notification, 'id' | 'date' | 'read'> & { date?: Date },
) {
  const { list } = notifications.get();
  const id = String(list.length + 1);
  const notification = { date: getNow(), ...details, id, read: false };
  notifications.update({ list: [notification, ...list] });
  showOnPhone(notification);
}

export function markRead(id: string) {
  const { list } = notifications.get();
  notifications.update({
    list: list.map((item) => (item.id === id ? { ...item, read: true } : item)),
  });
}

export function markAllRead() {
  const { list } = notifications.get();
  notifications.update({ list: list.map((item) => ({ ...item, read: true })) });
}
