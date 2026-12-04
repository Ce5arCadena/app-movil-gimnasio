import { View } from 'react-native';

import { Text } from '@/shared/ui';

import type { CalendarWeek } from '../attendance-month';
import { WEEKDAY_LABELS } from '../messages';
import { CalendarDay } from './CalendarDay';

export type MonthCalendarProps = {
  weeks: CalendarWeek[];
};

export function MonthCalendar({ weeks }: MonthCalendarProps) {
  return (
    <View className="gap-xs">
      <View className="flex-row">
        {WEEKDAY_LABELS.map((label) => (
          <View key={label} className="flex-1 items-center">
            <Text role="bodySm" color="ink-soft">
              {label}
            </Text>
          </View>
        ))}
      </View>
      {weeks.map((week, weekIndex) => (
        <View key={weekIndex} className="flex-row">
          {week.map((cell, cellIndex) => (
            <CalendarDay key={cellIndex} cell={cell} />
          ))}
        </View>
      ))}
    </View>
  );
}
