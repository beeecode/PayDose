import { createStore } from '@/data/store';

export const supportTopics = {
  transaction: 'Transaction issue',
  account: 'Account help',
  bank: 'Bank or deposit account',
  identity: 'Identity check',
  closing: 'Close my account',
  other: 'Something else',
};

export type SupportTopic = keyof typeof supportTopics;

type SupportRequest = { id: string; topic: SupportTopic; message: string };

// What the user asked support. The newest one is first. In the demo, nothing is really sent.
const requests = createStore({ list: [] as SupportRequest[] });

export const useSupportRequests = () => requests.use().list;
export const resetSupportRequests = requests.reset;

// Returns the new ID, like PD-SUP-001.
export function addSupportRequest(topic: SupportTopic, message: string) {
  const { list } = requests.get();
  const id = `PD-SUP-${String(list.length + 1).padStart(3, '0')}`;
  requests.update({ list: [{ id, topic, message }, ...list] });
  return id;
}
