import { StyleSheet, View } from 'react-native';

import { ChoiceCard } from '@/components/choice-card';
import { ErrorText } from '@/components/error-text';
import { FieldLabel } from '@/components/field-label';
import type { Gender } from '@/data/account';

type Props = {
  gender: Gender | undefined;
  onChange: (gender: Gender) => void;
  error?: string;
};

// Male or female. It sets the picture on the profile.
export function GenderChoice({ gender, onChange, error }: Props) {
  return (
    <View role="radiogroup" aria-label="Gender">
      <FieldLabel>Gender</FieldLabel>
      <View style={styles.row}>
        <View style={styles.choice}>
          <ChoiceCard title="Male" chosen={gender === 'male'} onPress={() => onChange('male')} />
        </View>
        <View style={styles.choice}>
          <ChoiceCard
            title="Female"
            chosen={gender === 'female'}
            onPress={() => onChange('female')}
          />
        </View>
      </View>
      {!!error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  choice: {
    flex: 1,
  },
});
