import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { MAX_STAGGER_ITEMS, useMotion } from '@/shared/theme';
import { Text } from '@/shared/ui';

import type { DayDescription } from '../attendance-month';
import { DAYS_LIST_TITLE } from '../messages';
import { AttendanceDayRow } from './AttendanceDayRow';

export type AttendanceDayListProps = {
  days: DayDescription[];
};

export function AttendanceDayList({ days }: AttendanceDayListProps) {
  const motion = useMotion();

  return (
    <View className="gap-sm">
      <Text role="sectionTitle" accessibilityRole="header">
        {DAYS_LIST_TITLE}
      </Text>
      {days.map((day, index) => (
        // Solo las primeras filas entran en cascada: más allá la cascada se vuelve lenta.
        <Animated.View
          key={day.date}
          entering={index < MAX_STAGGER_ITEMS ? motion.enter(index) : undefined}
        >
          <AttendanceDayRow description={day} />
        </Animated.View>
      ))}
    </View>
  );
}
