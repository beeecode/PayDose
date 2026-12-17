import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DetailList } from '@/components/detail-list';
import { IconCard } from '@/components/icon-card';
import { Sheet } from '@/components/sheet';
import { type BankAccount, useAccount } from '@/data/account';
import { hideNumber } from '@/helpers/bank-account';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

type Props = {
  visible: boolean;
  account: BankAccount;
  saved: boolean;
  onSave: () => void;
  // Only when the user is withdrawing.
  onContinue?: () => void;
  onManage: () => void;
  onClose: () => void;
};

// Shows the new bank account to confirm. After saving, it says that it is saved.
export function BankAccountSheet({
  visible,
  account,
  saved,
  onSave,
  onContinue,
  onManage,
  onClose,
}: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const { firstName, lastName } = useAccount();
  const name = `${firstName} ${lastName}`;

  return (
    <Sheet
      visible={visible}
      title={saved ? 'Bank account saved' : 'Confirm bank account'}
      onClose={onClose}>
      {saved ? (
        <View style={styles.saved}>
          <View style={styles.iconBox}>
            <Image
              source={require('@/assets/icons/check-circle.svg')}
              tintColor={theme.success}
              style={styles.icon}
            />
          </View>
          <Text style={[styles.message, styles.center]}>
            Your bank account was added in this demo.
          </Text>
          <IconCard
            icon="wallet"
            title={account.bankName}
            note={`${name} · ${hideNumber(account.number)} · Verified`}
            color="tint"
          />
          {onContinue && (
            <Button title="Continue withdrawal" color="blue" small onPress={onContinue} />
          )}
          <Button
            title="Manage accounts"
            color={onContinue ? 'pale' : 'blue'}
            small
            onPress={onManage}
          />
        </View>
      ) : (
        <>
          <Text style={styles.message}>Your account name matches in this demo.</Text>
          <View style={styles.nameBox}>
            <Text style={styles.small}>Verified account name</Text>
            <Text style={styles.name}>{name}</Text>
          </View>
          <DetailList
            details={[
              { label: 'Bank', value: account.bankName },
              { label: 'Account', value: hideNumber(account.number) },
              { label: 'Name match', value: 'Confirmed · demo', important: true },
            ]}
          />
          <View style={styles.note}>
            <Text style={styles.small}>
              Check the details. Only save a bank account that belongs to you.
            </Text>
          </View>
          <Button title="Save verified account" color="blue" small onPress={onSave} />
        </>
      )}
    </Sheet>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    message: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 18,
    },
    center: {
      textAlign: 'center',
    },
    nameBox: {
      gap: 6,
      marginTop: 17,
      marginBottom: 6,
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
    name: {
      color: theme.text,
      fontFamily: fonts.bold,
      fontSize: 24,
      lineHeight: 30,
    },
    note: {
      marginVertical: 20,
      padding: 12,
      borderRadius: 12,
      backgroundColor: theme.raised,
    },
    saved: {
      gap: 12,
    },
    iconBox: {
      width: 52,
      height: 52,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: 6,
      borderRadius: 18,
      backgroundColor: theme.successTint,
    },
    icon: {
      width: 32,
      height: 32,
    },
  });
