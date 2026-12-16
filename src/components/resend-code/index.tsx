import { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

// How long to wait before asking for another code.
const WAIT_SECONDS = 30;

// Counts down, then shows the Resend link.
export function ResendCode({ onResend }: { onResend: () => void }) {
  const [sentAt, setSentAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [resent, setResent] = useState(false);

  // Using the clock keeps the count right when the app is in the background.
  const secondsPassed = Math.floor((now - sentAt) / 1000);
  const secondsLeft = WAIT_SECONDS - secondsPassed;
  const waiting = secondsLeft > 0;

  useEffect(() => {
    if (waiting) {
      const timer = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(timer);
    }
  }, [waiting]);

  function resend() {
    setSentAt(Date.now());
    setNow(Date.now());
    setResent(true);
    AccessibilityInfo.announceForAccessibility('New code sent.');
    onResend();
  }

  if (waiting) {
    return (
      <Text style={[styles.text, styles.waiting]}>
        {resent && <Text style={styles.sent}>New code sent. </Text>}
        Resend code in {secondsLeft}s
      </Text>
    );
  }

  return (
    <Pressable accessibilityRole="button" hitSlop={14} onPress={resend}>
      <Text style={styles.text}>{"Didn't get a code? Resend"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    alignSelf: 'center',
    color: colors.light.link,
    fontFamily: fonts.label,
    fontSize: 13,
    lineHeight: 16,
    textAlign: 'center',
  },
  waiting: {
    color: colors.light.muted,
    // Keeps the text still while the numbers change.
    fontVariant: ['tabular-nums'],
  },
  sent: {
    color: colors.light.success,
  },
});
