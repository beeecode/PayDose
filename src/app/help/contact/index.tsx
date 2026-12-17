import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Keyboard } from 'react-native';

import { Button } from '@/components/button';
import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { SuccessSheet } from '@/components/success-sheet';
import { TextField } from '@/components/text-field';
import { TopicField } from '@/components/topic-field';
import { addSupportRequest, type SupportTopic } from '@/data/support-requests';

export default function ContactSupportScreen() {
  const params = useLocalSearchParams<{ topic: SupportTopic }>();
  const [topic, setTopic] = useState(params.topic);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [id, setId] = useState('');
  const [sent, setSent] = useState(false);

  function changeMessage(text: string) {
    setMessage(text);
    setError('');
  }

  function sendRequest() {
    Keyboard.dismiss();

    if (!message.trim()) {
      setError('Tell us what happened.');
    } else if (!sent) {
      setId(addSupportRequest(topic, message.trim()));
      setSent(true);
    }
  }

  // Replaces this page, so Back goes to where the user came from.
  function viewRequest() {
    setSent(false);
    router.replace({ pathname: '/help/request-details', params: { id } });
  }

  return (
    <>
      <FormPage
        header="Contact support"
        title="Tell us what happened."
        subtitle="Tell us the issue. Don't share your PIN, password or private details."
        footer={<Button title="Send request" color="blue" onPress={sendRequest} />}>
        <TopicField topic={topic} onChange={setTopic} />
        <TextField
          label="Your message"
          icon="email"
          placeholder="Describe your issue…"
          multiline
          maxLength={500}
          value={message}
          onChangeText={changeMessage}
          error={error}
        />
        <InfoBox title="Demo only" text="No message is sent in this demo." />
      </FormPage>

      <SuccessSheet
        visible={sent}
        title="Request submitted"
        message="Your demo request is ready."
        details={[
          { label: 'Request reference', value: id },
          { label: 'Status', value: 'Submitted · demo', important: true },
        ]}
        note="No real support request was sent."
        onBack={viewRequest}>
        <Button title="View request" color="blue" small onPress={viewRequest} />
      </SuccessSheet>
    </>
  );
}
