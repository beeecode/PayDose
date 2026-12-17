import { router } from 'expo-router';

import { FormPage } from '@/components/form-page';
import { IconCard } from '@/components/icon-card';
import { InfoBox } from '@/components/info-box';
import { supportTopics, useSupportRequests } from '@/data/support-requests';
import { openSupport } from '@/helpers/open-support';

export default function MyRequestsScreen() {
  const requests = useSupportRequests();

  return (
    <FormPage
      header="My requests"
      headerAction={{ title: 'New request', onPress: () => openSupport('other') }}
      title="Keep track."
      subtitle="Track your demo support requests."
      footer={null}>
      {requests.map(({ id, topic }) => (
        <IconCard
          key={id}
          icon="clockGrey"
          title={id}
          note={`${supportTopics[topic]} · Open · Demo`}
          color="plain"
          onPress={() => router.push({ pathname: '/help/request-details', params: { id } })}
        />
      ))}
      {requests.length === 0 && (
        <InfoBox
          color="plain"
          title="No requests yet"
          text="A request appears here after you contact support."
        />
      )}
    </FormPage>
  );
}
