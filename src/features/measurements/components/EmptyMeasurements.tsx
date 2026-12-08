import { Button, Card, EmptyState } from '@/shared/ui';

import { EMPTY_ACTION_LABEL, EMPTY_MESSAGE, EMPTY_TITLE } from '../messages';

export type EmptyMeasurementsProps = {
  onAdd: () => void;
};

// Sin ninguna toma: la acción está en la tarjeta, no en el botón flotante.
export function EmptyMeasurements({ onAdd }: EmptyMeasurementsProps) {
  return (
    <Card elevation="e2">
      <EmptyState icon="chart" title={EMPTY_TITLE} message={EMPTY_MESSAGE} layout="inline">
        <Button label={EMPTY_ACTION_LABEL} icon="plus" onPress={onAdd} />
      </EmptyState>
    </Card>
  );
}
