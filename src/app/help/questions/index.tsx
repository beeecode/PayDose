import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { PillButton } from '@/components/pill-button';
import { type Question, questions } from '@/data/questions';
import { openSupport } from '@/helpers/open-support';

const names = Object.keys(questions) as Question[];

export default function QuestionsScreen() {
  return (
    <FormPage
      header="Help centre"
      title="Good to know."
      subtitle="Answers to common PayDose questions."
      footer={null}>
      {names.map((name) => (
        <IconCard
          key={name}
          icon={questions[name].icon}
          title={questions[name].question}
          note={questions[name].note}
          color="plain"
          onPress={() => router.push({ pathname: '/help/answer', params: { name } })}
        />
      ))}
      <View style={styles.button}>
        <PillButton
          title="Contact support"
          color="blue"
          icon="question"
          onPress={() => openSupport('other')}
        />
      </View>
    </FormPage>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
  },
});
