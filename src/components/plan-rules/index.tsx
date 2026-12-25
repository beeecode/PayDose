import { InfoBox } from '@/components/info-box';
import { getReleaseText, getUnusedFareText } from '@/helpers/plan';

type Props = {
  returnUnused: boolean;
  weekly: boolean;
};

// The rules of a transport plan.
export function PlanRules({ returnUnused, weekly }: Props) {
  return (
    <>
      <InfoBox
        title="Strict fare protection"
        text={`You can't withdraw future fare early. ${getReleaseText(weekly)}`}
      />
      <InfoBox color="warm" title="Unused fare" text={getUnusedFareText(returnUnused, weekly)} />
      <InfoBox
        color="plain"
        title="Changing your plan"
        text="Changes start the next day. They don't release saved fare early."
      />
      <InfoBox
        color="plain"
        title="Fees and leftover money"
        text="PayDose charges 1.5% of the plan when you start it or add days. The fee is not refunded. Adding money and withdrawing are free. Leftover money becomes available the day after your plan ends."
      />
    </>
  );
}
