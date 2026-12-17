import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { SuccessSheet } from '@/components/success-sheet';
import type { FinishedPlan } from '@/data/finished-plans';
import { toNaira } from '@/helpers/money';
import { countDays } from '@/helpers/plan';

type Props = {
  visible: boolean;
  plan: FinishedPlan;
  // Without this, there is no button for a new plan.
  onPlanAgain?: () => void;
  onClose: () => void;
};

// Says how a finished plan went.
export function PlanCompletedSheet({ visible, plan, onPlanAgain, onClose }: Props) {
  const { name, travelDays, leftover } = plan;

  return (
    <SuccessSheet
      visible={visible}
      title="Plan completed"
      message="All scheduled fares have been released."
      details={[
        { label: 'Plan', value: name },
        { label: 'Completed plan', value: countDays(travelDays, 'travel day') },
        { label: 'Fare releases', value: 'Complete', important: true },
      ]}
      note={
        leftover > 0
          ? `${toNaira(leftover)} was left over. It moved to your available balance. Demo only.`
          : 'No saved fare was left over. Demo only.'
      }
      onBack={onClose}>
      <View style={styles.buttons}>
        {onPlanAgain && (
          <View style={styles.button}>
            <Button title="Plan next month" color="blue" small onPress={onPlanAgain} />
          </View>
        )}
        <View style={styles.button}>
          <Button title="Done" color="pale" small onPress={onClose} />
        </View>
      </View>
    </SuccessSheet>
  );
}

const styles = StyleSheet.create({
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
  },
});
