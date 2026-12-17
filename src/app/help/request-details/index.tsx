import { useLocalSearchParams } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';
import { supportTopics, useSupportRequests } from '@/data/support-requests';

export default function RequestDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const request = useSupportRequests().find((item) => item.id === id);
  if (!request) return null;

  return (
    <FormPage
      header="Request details"
      title="We're reviewing it."
      subtitle={`Support reference ${id} · Demo`}
      footer={null}>
      <InfoBox
        title="Status: Open"
        text="Live support and response times are not set up yet."
      />
      <InfoBox title={supportTopics[request.topic]} text={request.message} />
    </FormPage>
  );
}
