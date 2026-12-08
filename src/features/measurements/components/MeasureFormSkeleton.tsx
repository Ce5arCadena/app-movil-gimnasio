import { View } from 'react-native';

import { radius, useScaledSize } from '@/shared/theme';
import { Skeleton } from '@/shared/ui';

import { LOADING_FORM_LABEL } from '../messages';

const FIELD_HEIGHT = 76;
const SECTION_HEIGHT = 260;

// Mismo hueco que la fecha y los grupos de medidas mientras llega la toma a editar.
export function MeasureFormSkeleton() {
  const scaled = useScaledSize();

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={LOADING_FORM_LABEL}
      className="gap-md"
    >
      <Skeleton height={scaled(FIELD_HEIGHT)} radius={radius.field} />
      <Skeleton height={scaled(SECTION_HEIGHT)} radius={radius.card} />
      <Skeleton height={scaled(SECTION_HEIGHT)} radius={radius.card} />
    </View>
  );
}
