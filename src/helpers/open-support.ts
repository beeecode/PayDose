import { router } from 'expo-router';

import type { SupportTopic } from '@/data/support-requests';

// Opens Contact support, with the topic already filled in.
export function openSupport(topic: SupportTopic) {
  router.push({ pathname: '/help/contact', params: { topic } });
}
