import { IconCard } from '@/components/icon-card';
import type { Transaction } from '@/data/transactions';
import {
  getTransactionInfo,
  getTransactionNote,
  getTransactionSign,
  openTransaction,
} from '@/helpers/transactions';
import { useMoney } from '@/hooks/use-money';

// One transaction in a list. It opens the details.
export function TransactionCard({ transaction }: { transaction: Transaction }) {
  const money = useMoney();
  const { icon, title } = getTransactionInfo(transaction.kind);

  return (
    <IconCard
      icon={icon}
      title={title}
      note={getTransactionNote(transaction)}
      amount={`${getTransactionSign(transaction)}${money(transaction.amount)}`}
      color="plain"
      onPress={() => openTransaction(transaction)}
    />
  );
}
