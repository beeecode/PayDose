import { createStore } from '@/data/store';

// Choices the user makes about the app.
const settings = createStore({
  hideAmounts: false,
  fareReminders: true,
  // The explanation before the phone's notification question opens only once.
  askedForNotifications: false,
  // Empty until the user chooses. Until then the app follows the phone.
  darkMode: undefined as boolean | undefined,
});

export const getSettings = settings.get;
export const useSettings = settings.use;
export const updateSettings = settings.update;
export const resetSettings = settings.reset;
