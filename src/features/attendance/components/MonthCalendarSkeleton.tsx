import { View } from 'react-native';

import { useScaledSize } from '@/shared/theme';
import { Skeleton } from '@/shared/ui';

import { LOADING_MONTH_LABEL } from '../messages';

const CALENDAR_HEIGHT = 280;

// Mismo hueco que el calendario mientras llega el mes.
export function MonthCalendarSkeleton() {
  const scaled = useScaledSize();

  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={LOADING_MONTH_LABEL}>
      <Skeleton height={scaled(CALENDAR_HEIGHT)} />
    </View>
  );
}
