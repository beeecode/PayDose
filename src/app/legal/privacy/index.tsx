import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';

export default function PrivacyNoticeScreen() {
  return (
    <FormPage
      header="Privacy notice"
      title="Your data matters."
      subtitle="The final privacy notice will explain how data is used, kept and your privacy rights."
      footer={null}>
      <InfoBox
        title="Draft policy"
        text="Our final privacy notice is not ready. This is not a published policy."
      />
    </FormPage>
  );
}
