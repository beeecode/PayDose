import { setStringAsync } from 'expo-clipboard';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Share, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { ConfettiBurst } from '@/components/confetti-burst';
import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { useAccount } from '@/data/account';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

const COPIED_TIME = 3000;

// Turns 0000001234 into 0000 00 1234, which is easier to read.
function addSpaces(number: string) {
  return `${number.slice(0, 4)} ${number.slice(4, 6)} ${number.slice(6)}`;
}

export default function AddMoneyScreen() {
  const { firstName, lastName, bankName, accountNumber } = useAccount();
  const [copied, setCopied] = useState(false);
  // Goes up each time the number is copied, which plays the confetti.
  const [copies, setCopies] = useState(0);

  // Hides "Copied" after a few seconds.
  useEffect(() => {
    if (!copied) return;

    const timer = setTimeout(() => setCopied(false), COPIED_TIME);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyNumber() {
    await setStringAsync(accountNumber);
    setCopied(true);
    setCopies(copies + 1);
    AccessibilityInfo.announceForAccessibility('Copied');
  }

  // Opens the phone's share menu.
  function shareDetails() {
    const lines = [
      'Demo, do not send money',
      `Bank: ${bankName}`,
      `Account number: ${accountNumber}`,
      `Account name: ${firstName} ${lastName}`,
    ];
    Share.share({ message: lines.join('\n') });
  }

  return (
    <FormPage
      header="Add money"
      title="Add money to your wallet."
      subtitle="Send money to your deposit account to add money to PayDose."
      footer={
        <Button
          title="I've made a transfer"
          color="blue"
          onPress={() => router.push('/add-money/pending')}
        />
      }>
      <View style={styles.card}>
        <Image source={require('@/assets/images/account-lines.svg')} style={styles.lines} />
        <Text style={styles.label}>YOUR DEPOSIT ACCOUNT</Text>
        <Text style={styles.number}>{addSpaces(accountNumber)}</Text>
        <Text style={styles.details}>
          {bankName} · {firstName} {lastName}
        </Text>
        <Text style={styles.warning}>Demo, do not send money</Text>
      </View>

      <View>
        <IconCard
          icon="wallet"
          title="Copy account number"
          note={copied ? 'Copied' : 'Tap to copy'}
          rollNote
          color="plain"
          end={copied ? 'tick' : 'none'}
          onPress={copyNumber}
        />
        <ConfettiBurst play={copies} />
      </View>
      <IconCard
        icon="share"
        title="Share account details"
        note="Send them to someone else"
        color="plain"
        end="none"
        onPress={shareDetails}
      />
      <InfoBox
        title="How it works"
        text="The live app shows verified bank details. You can't send money to this example."
      />
    </FormPage>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 142,
    overflow: 'hidden',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: colors.brand.blue,
  },
  lines: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 165,
    height: 142,
  },
  label: {
    color: colors.brand.white,
    fontFamily: fonts.label,
    fontSize: 12,
    lineHeight: 15,
  },
  number: {
    marginTop: 7,
    color: colors.brand.white,
    fontFamily: fonts.number,
    fontSize: 28,
    lineHeight: 35,
    letterSpacing: -0.9,
  },
  details: {
    marginTop: 15,
    color: colors.brand.white,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 16,
  },
  warning: {
    marginTop: 4,
    color: colors.brand.white,
    fontFamily: fonts.label,
    fontSize: 13,
    lineHeight: 16,
  },
});
