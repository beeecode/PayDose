import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AmountChoices } from '@/components/amount-choices';
import { Button } from '@/components/button';
import { ErrorText } from '@/components/error-text';
import { FormPage } from '@/components/form-page';
import { Icon } from '@/components/icon';
import { NumberPad } from '@/components/number-pad';
import { TextLink } from '@/components/text-link';
import { useAccount } from '@/data/account';
import { updateWithdrawal } from '@/data/withdrawal';
import { toNaira } from '@/helpers/money';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

// A sample. The real limit comes from our partner.
const SMALLEST_AMOUNT = 100;

export default function WithdrawalAmountScreen() {
  const styles = getStyles(useTheme());
  const { available, bankAccounts } = useAccount();
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState('');

  function changeAmount(newAmount: number) {
    setAmount(newAmount);
    setError('');
  }

  function next() {
    if (amount === 0) {
      setError('Enter an amount.');
    } else if (amount < SMALLEST_AMOUNT) {
      setError(`Withdraw at least ${toNaira(SMALLEST_AMOUNT)} (sample).`);
    } else if (amount > available) {
      router.push('/withdraw/not-enough-money');
    } else {
      updateWithdrawal({ amount });
      const hasBank = bankAccounts.length > 0;
      router.push(hasBank ? '/withdraw/choose-bank' : '/withdraw/no-bank-account');
    }
  }

  return (
    <FormPage
      header="Withdraw money"
      step={1}
      steps={4}
      title="How much?"
      subtitle="Withdraw only from your available balance."
      footer={
        <>
          <Button title="Continue" color="blue" onPress={next} />
          <View style={styles.link}>
            <TextLink
              title="Why can't I withdraw more?"
              onPress={() => router.push('/withdraw/available-balance')}
            />
          </View>
        </>
      }>
      <View>
        <View style={[styles.box, !!error && styles.boxError]}>
          <Text style={styles.label}>AVAILABLE TO WITHDRAW · {toNaira(available)}</Text>
          <View style={styles.row}>
            <Icon name="wallet" />
            <Text
              style={[styles.amount, amount === 0 && styles.noAmount]}
              numberOfLines={1}
              adjustsFontSizeToFit>
              {toNaira(amount)}
            </Text>
          </View>
        </View>
        {!!error && <ErrorText>{error}</ErrorText>}
      </View>

      <AmountChoices amount={amount} max={available} onChoose={changeAmount} />
      <NumberPad amount={amount} onChange={changeAmount} />
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      minHeight: 105,
      gap: 9,
      paddingTop: 11,
      paddingHorizontal: 14,
      borderWidth: 1.5,
      borderColor: theme.link,
      borderRadius: 20,
      backgroundColor: theme.raised,
    },
    boxError: {
      borderColor: theme.error,
    },
    label: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 12,
      lineHeight: 15,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
    },
    amount: {
      flex: 1,
      color: theme.text,
      fontFamily: fonts.number,
      fontSize: 36,
      lineHeight: 44,
      letterSpacing: -1,
    },
    noAmount: {
      color: theme.muted,
    },
    link: {
      marginBottom: 16,
    },
  });
