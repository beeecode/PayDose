// The common questions, with their answers.
export const questions = {
  early: {
    icon: 'lockGrey',
    question: 'Can I withdraw saved fare early?',
    note: 'Early withdrawal rules',
    answer:
      "No. Saved fare stays locked until its travel day. This keeps every day's fare safe until your next payday.",
  },
  dailyFare: {
    icon: 'calendarGrey',
    question: 'Where does my daily fare go?',
    note: 'Automatically into your wallet',
    answer:
      "It moves into your wallet at the time you chose: on each travel day, or the whole week's fare on the week's first travel day. Unused fare stays there or goes back to your saved fare at 11:59 PM. You choose both when you create your plan.",
  },
  ownBank: {
    icon: 'walletGrey',
    question: 'Can I send money to someone else?',
    note: 'Only your own verified bank accounts',
    answer: 'No. You can only withdraw to your own verified bank accounts.',
  },
} as const;

export type Question = keyof typeof questions;
