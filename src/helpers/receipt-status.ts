import type { ChipColor } from '@/components/chip';
import type { WithdrawalStatus } from '@/data/transactions';

type ReceiptStatus = { title: string; color: ChipColor; message: string };

// The words and the colour on a receipt, for each status.
export function getReceiptStatus(status?: WithdrawalStatus): ReceiptStatus {
  if (status === 'sent') {
    return {
      title: 'Successful',
      color: 'green',
      message: 'Demo receipt. Not proof of payment.',
    };
  }
  if (status === 'failed') {
    return {
      title: 'Failed',
      color: 'red',
      message: 'Check whether your money has been returned.',
    };
  }
  if (status === 'returned') {
    return { title: 'Reversed', color: 'blue', message: 'Money returned in this demo.' };
  }
  return { title: 'Pending', color: 'orange', message: 'Payment is not confirmed yet.' };
}
