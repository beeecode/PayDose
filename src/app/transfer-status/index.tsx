import { FormPage } from '@/components/form-page';
import { IconCard, type IconCardIcon } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { useActivityFilter } from '@/data/activity-filter';
import { useTransactions, type WithdrawalStatus } from '@/data/transactions';
import { getTransactionNote, inMonth, openTransaction } from '@/helpers/transactions';
import { useMoney } from '@/hooks/use-money';

function getLook(status: WithdrawalStatus): { title: string; icon: IconCardIcon } {
  if (status === 'failed') return { title: 'Withdrawal failed', icon: 'warning' };
  if (status === 'returned') return { title: 'Money returned', icon: 'check' };
  return { title: 'Withdrawal pending', icon: 'clock' };
}

// The withdrawals that are not successful.
export default function TransferStatusScreen() {
  const { month } = useActivityFilter();
  const transactions = inMonth(useTransactions(), month);
  const money = useMoney();

  return (
    <FormPage
      header="Transfer status"
      title="Know where it stands."
      subtitle={`Pending, failed or returned withdrawals${month && ` in ${month}`}.`}
      footer={null}>
      {transactions.map((item) => {
        if (!item.status || item.status === 'sent') return null;
        const { title, icon } = getLook(item.status);
        return (
          <IconCard
            key={item.id}
            icon={icon}
            title={title}
            note={getTransactionNote(item)}
            amount={money(item.amount)}
            color="plain"
            onPress={() => openTransaction(item)}
          />
        );
      })}
      {!transactions.some(({ status }) => status && status !== 'sent') && (
        <InfoBox
          color="plain"
          title="Nothing to check"
          text="No withdrawals are pending, failed or returned."
        />
      )}
    </FormPage>
  );
}
