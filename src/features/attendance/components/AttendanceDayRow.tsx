import { Card, Text } from '@/shared/ui';

import type { DayDescription } from '../attendance-month';

export type AttendanceDayRowProps = {
  description: DayDescription;
};

export function AttendanceDayRow({ description }: AttendanceDayRowProps) {
  return (
    <Card>
      <Text role="label">{description.date}</Text>
      <Text role="body">{description.checkIn}</Text>
      {description.checkOut ? <Text role="body">{description.checkOut}</Text> : null}
    </Card>
  );
}
