import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { MAX_STAGGER_ITEMS, radius, useMotion, useScaledSize } from '@/shared/theme';
import { Skeleton, Text } from '@/shared/ui';

import { sortNewestFirst } from '../measurement-format';
import { LOADING_MEASUREMENTS_LABEL, NO_TAKES_IN_RANGE_MESSAGE, TAKES_TITLE } from '../messages';
import type { Measurement } from '../types';
import { MeasureRow } from './MeasureRow';

const SKELETON_ROW_HEIGHT = 110;

export type MeasureListProps = {
  // De la más antigua a la más reciente, tal como llega.
  measurements: Measurement[];
  // Llegan las tomas del periodo elegido.
  isLoading: boolean;
  onEdit: (id: number) => void;
};

// Alternativa accesible a la gráfica: cada toma con su fecha y sus valores, la más reciente primero.
// Es un scroll único con el resto de la pantalla; el volumen está acotado por el periodo elegido.
export function MeasureList({ measurements, isLoading, onEdit }: MeasureListProps) {
  const motion = useMotion();
  const scaled = useScaledSize();

  function renderBody() {
    if (isLoading) {
      return (
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={LOADING_MEASUREMENTS_LABEL}
          className="gap-sm"
        >
          <Skeleton height={scaled(SKELETON_ROW_HEIGHT)} radius={radius.card} />
          <Skeleton height={scaled(SKELETON_ROW_HEIGHT)} radius={radius.card} />
        </View>
      );
    }
    if (measurements.length === 0) {
      return (
        <Text role="bodySm" color="ink-soft">
          {NO_TAKES_IN_RANGE_MESSAGE}
        </Text>
      );
    }
    return sortNewestFirst(measurements).map((measurement, index) => (
      // Solo las primeras filas entran en cascada: más allá la cascada se vuelve lenta.
      <Animated.View
        key={measurement.id}
        entering={index < MAX_STAGGER_ITEMS ? motion.enter(index) : undefined}
      >
        <MeasureRow measurement={measurement} onEdit={onEdit} />
      </Animated.View>
    ));
  }

  return (
    <View className="gap-sm">
      <Text role="sectionTitle" accessibilityRole="header">
        {TAKES_TITLE}
      </Text>
      {renderBody()}
    </View>
  );
}
