import { FormPage } from '@/components/form-page';
import { InfoBox } from '@/components/info-box';

export default function TermsScreen() {
  return (
    <FormPage
      header="Terms of service"
      title="Terms of service."
      subtitle="Final terms will explain fees, daily fare releases, protection and how to resolve disputes."
      footer={null}>
      <InfoBox
        title="Draft policy"
        text="Our partner's final terms are not ready. This is not a published policy."
      />
    </FormPage>
  );
}
