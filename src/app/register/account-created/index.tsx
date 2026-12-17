import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { useAccount } from '@/data/account';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/fonts';

export default function AccountCreatedScreen() {
  const { firstName } = useAccount();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 85, paddingBottom: insets.bottom + 16 },
      ]}
      alwaysBounceVertical={false}>
      <StatusBar style="dark" />

      <View style={styles.person}>
        <Image source={require('@/assets/icons/person-blue.svg')} style={styles.personIcon} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        Welcome, {firstName}!
      </Text>
      <Text style={styles.subtitle}>Your PayDose account is ready.</Text>

      <View style={styles.card}>
        <View style={[styles.row, styles.doneRow]}>
          <Image source={require('@/assets/icons/check-circle.svg')} style={styles.checkIcon} />
          <Text style={[styles.rowTitle, styles.rowText]}>Account created</Text>
        </View>

        <View style={styles.line} />

        <View style={[styles.row, styles.nextRow]}>
          <View style={styles.lockSpace}>
            <Image source={require('@/assets/icons/lock-blue.svg')} style={styles.lockIcon} />
          </View>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Verify your identity next</Text>
            <Text style={styles.rowNote}>Get your deposit account after verification.</Text>
          </View>
        </View>
      </View>

      <Button
        title="Verify my identity"
        color="blue"
        small
        onPress={() => router.push('/identity/introduction')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  content: {
    gap: 16,
    paddingHorizontal: 20,
  },
  person: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 18,
    backgroundColor: colors.light.tint,
  },
  personIcon: {
    width: 32,
    height: 32,
  },
  title: {
    color: colors.light.text,
    fontFamily: fonts.heading,
    fontSize: 26,
    lineHeight: 32,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.light.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
  card: {
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.light.cardBorder,
    borderRadius: 18,
    backgroundColor: colors.light.surface,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  doneRow: {
    minHeight: 44,
    alignItems: 'center',
  },
  nextRow: {
    minHeight: 66,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    color: colors.light.text,
    fontFamily: fonts.label,
    fontSize: 15,
    lineHeight: 21,
  },
  rowNote: {
    marginTop: 3,
    color: colors.light.muted,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
  },
  line: {
    height: 1,
    backgroundColor: colors.light.cardBorder,
  },
  checkIcon: {
    width: 24,
    height: 24,
  },
  lockSpace: {
    width: 24,
    height: 24,
    marginTop: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    width: 21.5,
    height: 21.5,
  },
});
