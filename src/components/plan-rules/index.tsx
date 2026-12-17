import { InfoBox } from '@/components/info-box';
import { getUnusedFareText } from '@/helpers/plan';

// The rules of a transport plan.
export function PlanRules({ returnUnused }: { returnUnused: boolean }) {
  return (
    <>
      <InfoBox
        title="Strict fare protection"
        text="You can't withdraw future fare early. You get one day's fare on each travel day."
      />
      <InfoBox color="warm" title="Unused fare" text={getUnusedFareText(returnUnused)} />
      <InfoBox
        color="plain"
        title="Changing your plan"
        text="Changes start the next day. They don't release saved fare early."
      />
      <InfoBox
        color="plain"
        title="Fees and leftover money"
        text="Fees are ₦0 (sample). Leftover money becomes available the day after your plan ends."
      />
    </>
  );
}
