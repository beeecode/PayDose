import { useRef, useState } from 'react';
import { StyleSheet, Text, type TextInputInstance } from 'react-native';

import { Button } from '@/components/button';
import { EmptyState } from '@/components/empty-state';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { TextField } from '@/components/text-field';
import { TransactionCard } from '@/components/transaction-card';
import { useTransactions } from '@/data/transactions';
import { matchesSearch } from '@/helpers/transactions';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

export default function SearchActivityScreen() {
  const styles = getStyles(useTheme());
  const transactions = useTransactions();
  const [text, setText] = useState('');
  const input = useRef<TextInputInstance>(null);

  const searching = text.trim() !== '';
  const results = searching ? transactions.filter((item) => matchesSearch(item, text)) : [];
  const found = results.length > 0;

  function clear() {
    setText('');
    input.current?.focus();
  }

  return (
    <FormPage
      header="Search activity"
      title="Find a transaction."
      subtitle="Search by name, amount or reference."
      footer={
        searching && (
          <Button title={found ? 'Clear search' : 'Try again'} color="blue" onPress={clear} />
        )
      }>
      <TextField
        label="Search"
        icon="search"
        placeholder="Name, amount or reference"
        inputRef={input}
        autoFocus
        autoCorrect={false}
        autoComplete="off"
        returnKeyType="search"
        value={text}
        onChangeText={setText}
      />

      {!searching && (
        <InfoBox
          color="plain"
          title="What you can type"
          text="For example: withdrawal, 2,000 or PD-DEMO-101."
        />
      )}
      {found && (
        <Text style={styles.heading}>
          {results.length} {results.length === 1 ? 'RESULT' : 'RESULTS'} · DEMO RECORDS
        </Text>
      )}
      {results.map((item) => (
        <TransactionCard key={item.id} transaction={item} />
      ))}
      {searching && !found && (
        <EmptyState
          icon="search"
          title="No results found"
          message="Try a different name, amount or reference."
        />
      )}
    </FormPage>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    heading: {
      color: theme.muted,
      fontFamily: fonts.label,
      fontSize: 11,
      lineHeight: 14,
    },
  });
