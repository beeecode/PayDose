import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DetailList } from '@/components/detail-list';
import { Sheet } from '@/components/sheet';
import { useAccount } from '@/data/account';
import { formatDate } from '@/helpers/dates';
import { toNaira } from '@/helpers/money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  total: number;
  fee: number;
  newPayday: Date;
  onConfirm: () => void;
  onClose: () => void;
};

// Shows the balances before and after the top-up, before the PIN.
export function ReviewTopUpSheet({ visible, total, fee, newPayday, onConfirm, onClose }: Props) {
  const styles = getStyles(useTheme());
  const { available, saved } = useAccount();

  return (
    <Sheet visible={visible} title="Confirm top-up" onClose={onClose}>
      <Text style={styles.message}>Check the amount before you confirm.</Text>
      <View style={styles.box}>
        <Text style={styles.small}>New saved fare</Text>
        <Text style={styles.amount}>{toNaira(saved + total)}</Text>
      </View>
      <DetailList
        details={[
          { label: 'Current saved fare', value: toNaira(saved) },
          { label: 'Top-up amount', value: toNaira(total) },
          { label: 'PayDose fee (1.5%)', value: toNaira(fee) },
          {
            label: 'Balance after top-up',
            value: toNaira(available - total - fee),
            important: true,
          },
        ]}
      />
      <View style={[styles.box, styles.note]}>
        <Text style={styles.small}>
          Your release time stays the same. Your next payday becomes {formatDate(newPayday)}.
        </Text>
      </View>
      <Button title="Enter PIN" color="blue" small onPress={onConfirm} />
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    message: {
      marginBottom: 14,
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
    },
    box: {
      gap: 6,
      padding: 14,
      borderRadius: 14,
      backgroundColor: theme.raised,
    },
    small: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    amount: {
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 24,
      lineHeight: 30,
    },
    note: {
      marginVertical: 20,
    },
  });
