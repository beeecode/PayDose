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
      'It moves into your wallet on each travel day, at the time you chose. Unused fare stays there or goes back to your saved fare at 11:59 PM. You choose this when you create your plan.',
  },
  ownBank: {
    icon: 'walletGrey',
    question: 'Can I send money to someone else?',
    note: 'Only your own verified bank accounts',
    answer: 'No. You can only withdraw to your own verified bank accounts.',
  },
} as const;

export type Question = keyof typeof questions;
