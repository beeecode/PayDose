import { type Href, router } from 'expo-router';

// Opens a page and closes all the others, so the user cannot go back to them.
export function openOnly(page: Href) {
  if (router.canDismiss()) {
    router.dismissAll();
  }
  router.replace(page);
}
