import { ScrollView } from 'react-native';

import { Text } from '@/shared/ui';

import type { CalendarWeek, DayDescription } from '../attendance-month';
import { AttendanceDayRow } from './AttendanceDayRow';
import { MonthCalendar } from './MonthCalendar';

export type MonthAttendanceProps = {
  visitsLabel: string;
  weeks: CalendarWeek[];
  days: DayDescription[];
};

// Resumen, calendario y lista de días en un único scroll.
export function MonthAttendance({ visitsLabel, weeks, days }: MonthAttendanceProps) {
  return (
    <ScrollView contentContainerClassName="gap-md">
      <Text role="sectionTitle">{visitsLabel}</Text>
      <MonthCalendar weeks={weeks} />
      {days.map((day) => (
        <AttendanceDayRow key={day.date} description={day} />
      ))}
    </ScrollView>
  );
}
