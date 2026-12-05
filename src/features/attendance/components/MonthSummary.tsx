import { View } from 'react-native';

import { Skeleton, Text } from '@/shared/ui';

import { getVisitsWord } from '../attendance-month';
import { inMonthLabel } from '../messages';

const SKELETON_WIDTH = '45%';
const SKELETON_HEIGHT = 56;

export type MonthSummaryProps = {
  // Visitas del mes tal como las cuenta el servidor.
  visits: number;
  // Mes y año en texto ("noviembre 2026").
  monthLabel: string;
};

// La cifra es la protagonista: acompaña al calendario sin competir con él.
export function MonthSummary({ visits, monthLabel }: MonthSummaryProps) {
  const word = getVisitsWord(visits);
  const period = inMonthLabel(monthLabel);

  return (
    <View
      accessible
      accessibilityLabel={`${visits} ${word} ${period}`}
      className="flex-row items-end gap-sm"
    >
      <Text role="display" color="link" tabular>
        {visits}
      </Text>
      <View className="pb-sm">
        <Text role="body" className="font-sans-medium">
          {word}
        </Text>
        <Text role="body" color="ink-soft">
          {period}
        </Text>
      </View>
    </View>
  );
}

export function MonthSummarySkeleton() {
  return <Skeleton width={SKELETON_WIDTH} height={SKELETON_HEIGHT} />;
}
