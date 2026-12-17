import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';

import { OptionRow } from '@/components/option-row';
import { Sheet } from '@/components/sheet';
import { type SupportTopic, supportTopics } from '@/data/support-requests';
import { type Theme, useTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';

const topics = Object.keys(supportTopics) as SupportTopic[];

type Props = {
  topic: SupportTopic;
  onChange: (topic: SupportTopic) => void;
};

// Shows what the request is about. Tapping it opens the list of topics.
export function TopicField({ topic, onChange }: Props) {
  const styles = getStyles(useTheme());
  const [open, setOpen] = useState(false);

  function openTopics() {
    Keyboard.dismiss();
    setOpen(true);
  }

  function choose(newTopic: SupportTopic) {
    setOpen(false);
    onChange(newTopic);
  }

  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={openTopics}
        style={({ pressed }) => [styles.box, pressed && styles.pressed]}>
        <View style={styles.words}>
          <Text style={styles.title}>Topic</Text>
          <Text style={styles.topic}>{supportTopics[topic]}</Text>
        </View>
        <Text style={styles.change}>Change</Text>
      </Pressable>

      <Sheet visible={open} title="Choose a topic" onClose={() => setOpen(false)}>
        <View style={styles.topics}>
          {topics.map((item) => (
            <OptionRow key={item} title={supportTopics[item]} onPress={() => choose(item)} />
          ))}
        </View>
      </Sheet>
    </>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: 18,
      backgroundColor: theme.activeTint,
    },
    pressed: {
      opacity: 0.7,
    },
    words: {
      flex: 1,
      gap: 5,
    },
    title: {
      color: theme.text,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    topic: {
      color: theme.muted,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
    change: {
      color: theme.link,
      fontFamily: fonts.label,
      fontSize: 13,
      lineHeight: 16,
    },
    topics: {
      gap: 8,
      marginTop: 12,
    },
  });
