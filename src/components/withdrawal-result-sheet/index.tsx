import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DetailList } from '@/components/detail-list';
import { Sheet } from '@/components/sheet';
import { SuccessTitle } from '@/components/success-title';
import { TransferAmount } from '@/components/transfer-amount';
import { useAccount } from '@/data/account';
import { toNaira } from '@/helpers/money';
import { openOnly } from '@/helpers/open-only';
import { openReceipt, useLatestWithdrawal } from '@/helpers/withdrawal';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// Opens when the withdrawal is sent, failed or returned.
// It is one popup, so "failed" can change to "returned" while it is open.
export function WithdrawalResultSheet() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const { firstName, lastName } = useAccount();
  const withdrawal = useLatestWithdrawal();
  const [closed, setClosed] = useState(false);
  if (!withdrawal) return null;

  const { status, id, amount } = withdrawal;
  const name = `${firstName} ${lastName}`;
  const finished = status === 'sent' || status === 'failed' || status === 'returned';

  function viewReceipt() {
    setClosed(true);
    openReceipt(id);
  }

  function goToWallet() {
    setClosed(true);
    openOnly('/wallet');
  }

  return (
    <Sheet visible={finished && !closed} onClose={goToWallet}>
      {status === 'sent' && (
        <>
          <SuccessTitle
            title="Withdrawal successful"
            message={`${toNaira(amount)} sent to ${name}.`}
            confetti
          />
          <Text style={styles.heading}>Transaction details</Text>
          <DetailList
            details={[
              { label: 'Amount', value: toNaira(amount) },
              { label: 'Recipient', value: name },
              { label: 'Transfer fee', value: toNaira(0) },
              { label: 'Total amount', value: toNaira(amount), important: true },
            ]}
          />
          <View style={styles.idBox}>
            <Text style={styles.small}>Transaction ID · demo</Text>
            <Text style={styles.id}>{id}</Text>
          </View>
          <Text style={[styles.small, styles.center]}>Demo only · not a real receipt</Text>
        </>
      )}

      {status === 'failed' && (
        <View style={styles.failed}>
          <View style={styles.iconBox}>
            <Image
              source={require('@/assets/icons/error.svg')}
              tintColor={theme.error}
              style={styles.icon}
            />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            Transfer failed
          </Text>
          <Text style={styles.message}>
            Check that your money has returned before trying again.
          </Text>
          <TransferAmount label="Requested amount">
            <Text style={styles.error}>Transfer not confirmed</Text>
            <Text style={styles.text}>Your money is on its way back to your wallet.</Text>
          </TransferAmount>
        </View>
      )}

      {status === 'returned' && (
        <>
          <SuccessTitle
            title="Money returned"
            message="Our partner confirmed your money was returned."
          />
          <Text style={styles.heading}>Details</Text>
          <DetailList
            details={[
              { label: 'Returned amount', value: toNaira(amount) },
              { label: 'Destination', value: 'Available balance' },
              { label: 'Reference', value: id, important: true },
            ]}
          />
          <Text style={[styles.text, styles.note]}>
            The withdrawal was reversed, not completed.
          </Text>
          <Text style={[styles.small, styles.center]}>Demo only</Text>
        </>
      )}

      <View style={styles.buttons}>
        <View style={styles.button}>
          <Button
            title={status === 'sent' ? 'View receipt' : 'View details'}
            color="blue"
            small
            onPress={viewReceipt}
          />
        </View>
        <View style={styles.button}>
          <Button
            title={status === 'failed' ? 'Go to wallet' : 'Done'}
            color="pale"
            small
            onPress={goToWallet}
          />
        </View>
      </View>
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    heading: {
      marginTop: 30,
      marginBottom: -3,
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 14,
      lineHeight: 19,
    },
    idBox: {
      gap: 5,
      marginTop: 14,
      marginBottom: 12,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 12,
      backgroundColor: theme.raised,
    },
    id: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 18,
    },
    small: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 11,
      lineHeight: 15,
    },
    center: {
      textAlign: 'center',
    },
    text: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
    note: {
      marginTop: 18,
      marginBottom: 10,
    },
    buttons: {
      flexDirection: 'row',
      gap: 8,
      marginTop: 24,
    },
    button: {
      flex: 1,
    },

    // Transfer failed
    failed: {
      gap: 12,
      paddingTop: 18,
    },
    iconBox: {
      width: 52,
      height: 52,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: 18,
      backgroundColor: theme.errorPanel,
    },
    icon: {
      width: 32,
      height: 32,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.heading,
      fontSize: 24,
      lineHeight: 30,
      textAlign: 'center',
    },
    message: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 14,
      lineHeight: 20,
      textAlign: 'center',
    },
    error: {
      color: theme.error,
      fontFamily: fonts.label,
      fontSize: 14,
      lineHeight: 20,
    },
  });
