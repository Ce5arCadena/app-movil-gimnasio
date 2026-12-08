import { View } from 'react-native';

import { radius, useScaledSize } from '@/shared/theme';
import { Skeleton } from '@/shared/ui';

import { LOADING_MEASUREMENTS_LABEL } from '../messages';

const CHART_CARD_HEIGHT = 330;
const ROW_HEIGHT = 110;

// Mismo hueco que la gráfica y las primeras tomas mientras llegan los datos.
export function MeasurementsSkeleton() {
  const scaled = useScaledSize();

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={LOADING_MEASUREMENTS_LABEL}
      className="gap-md"
    >
      <Skeleton height={scaled(CHART_CARD_HEIGHT)} radius={radius.card} />
      <Skeleton height={scaled(ROW_HEIGHT)} radius={radius.card} />
      <Skeleton height={scaled(ROW_HEIGHT)} radius={radius.card} />
    </View>
  );
}
