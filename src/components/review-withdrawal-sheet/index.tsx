import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DetailList } from '@/components/detail-list';
import { ProfilePicture } from '@/components/profile-picture';
import { Sheet } from '@/components/sheet';
import { type BankAccount, useAccount } from '@/data/account';
import { getWithdrawal } from '@/data/withdrawal';
import { hideNumber } from '@/helpers/bank-account';
import { toNaira } from '@/helpers/money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  bankAccount: BankAccount;
  onConfirm: () => void;
  onClose: () => void;
};

// Shows where the money comes from, where it goes and the total, before the PIN.
export function ReviewWithdrawalSheet({ visible, bankAccount, onConfirm, onClose }: Props) {
  const styles = getStyles(useTheme());
  const { firstName, lastName, available } = useAccount();
  const { amount } = getWithdrawal();

  const initials = (
    <View style={styles.circle}>
      <Text style={styles.initials} allowFontScaling={false}>
        {`${firstName[0]}${lastName[0]}`.toUpperCase()}
      </Text>
    </View>
  );

  return (
    <Sheet visible={visible} title="Review withdrawal" onClose={onClose}>
      <View style={styles.card}>
        <Text style={styles.small}>From</Text>
        <View style={styles.row}>
          <ProfilePicture size={38} />
          <View style={styles.text}>
            <Text style={styles.name}>You</Text>
            <Text style={styles.small}>Your PayDose wallet</Text>
          </View>
        </View>
        <View style={styles.row}>
          <Text style={[styles.small, styles.text]}>Available balance</Text>
          <Text style={styles.balance}>{toNaira(available)}</Text>
        </View>
      </View>

      <Text style={styles.arrow} accessible={false}>
        ↓
      </Text>

      <View style={styles.card}>
        <Text style={styles.small}>To</Text>
        <View style={styles.row}>
          {initials}
          <View style={styles.text}>
            <Text style={styles.name}>
              {firstName} {lastName}
            </Text>
            <Text style={styles.small}>
              {bankAccount.bankName} · {hideNumber(bankAccount.number)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.details}>
        <DetailList
          details={[
            { label: 'Amount', value: toNaira(amount) },
            { label: 'Payment method', value: 'Wallet' },
            { label: 'Transfer fee', value: 'Free' },
            { label: 'Total amount', value: toNaira(amount), important: true },
          ]}
        />
      </View>
      <Text style={[styles.small, styles.note]}>
        Withdrawals are free. Check the bank account before confirming.
      </Text>
      <Button title="Enter PIN" color="blue" small onPress={onConfirm} />
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      gap: 8,
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: 14,
      backgroundColor: theme.raised,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    circle: {
      width: 38,
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 19,
      backgroundColor: theme.activeTint,
    },
    initials: {
      color: theme.link,
      fontFamily: fonts.bold,
      fontSize: 13,
      lineHeight: 18,
    },
    text: {
      flex: 1,
    },
    name: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 19,
    },
    small: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 17,
    },
    balance: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 18,
    },
    arrow: {
      color: theme.link,
      fontFamily: fonts.bold,
      fontSize: 23,
      lineHeight: 32,
      textAlign: 'center',
    },
    details: {
      marginTop: 6,
    },
    note: {
      marginTop: 18,
      marginBottom: 24,
    },
  });
