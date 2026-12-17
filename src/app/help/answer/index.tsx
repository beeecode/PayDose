import { type Href, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { PillButton } from '@/components/pill-button';
import { usePlan } from '@/data/plan';
import { type Question, questions } from '@/data/questions';

const morePages: Record<Question, Href> = {
  early: '/plan/rules',
  dailyFare: '/plan/details',
  ownBank: '/bank-accounts',
};

// One page for every common question.
export default function AnswerScreen() {
  const { name } = useLocalSearchParams<{ name: Question }>();
  const { active } = usePlan();
  const { question, answer } = questions[name];

  // Two of the pages are about the user's plan, so they need one.
  const canLearnMore = active || name === 'ownBank';

  return (
    <FormPage header="Help centre" title={question} subtitle={answer} footer={null}>
      {canLearnMore && (
        <View style={styles.button}>
          <PillButton
            title="Learn more"
            color="blue"
            onPress={() => router.push(morePages[name])}
          />
        </View>
      )}
    </FormPage>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    marginTop: 16,
  },
});
