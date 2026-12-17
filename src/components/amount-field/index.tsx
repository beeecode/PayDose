import { TextField } from '@/components/text-field';

type Props = {
  label: string;
  placeholder: string;
  amount: number;
  onChange: (amount: number) => void;
  error?: string;
};

// A box for money. It adds the commas while the user types.
export function AmountField({ label, placeholder, amount, onChange, error }: Props) {
  return (
    <TextField
      label={label}
      icon="wallet"
      prefix="₦"
      placeholder={placeholder}
      keyboardType="number-pad"
      maxLength={9}
      value={amount === 0 ? '' : amount.toLocaleString('en-US')}
      onChangeText={(text) => onChange(Number(text.replace(/\D/g, '')))}
      error={error}
    />
  );
}
