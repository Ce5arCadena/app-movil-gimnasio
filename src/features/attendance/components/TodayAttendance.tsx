import { View } from 'react-native';

import { IconTile, Text } from '@/shared/ui';

import { describeAttendance } from '../attendance-state';
import { ATTENDANCE_TITLE } from '../messages';
import type { AttendanceToday } from '../types';
import { getTodayLook } from './today-look';

const TILE_SIZE = 44;

export type TodayAttendanceProps = {
  today: AttendanceToday;
};

// Solo el estado de hoy. Marcar entrada o salida se hace con el botón flotante (AttendanceFab).
export function TodayAttendance({ today }: TodayAttendanceProps) {
  const summary = describeAttendance(today);
  const look = getTodayLook(today);

  return (
    <View className="flex-row items-center gap-md">
      <IconTile name={look.icon} tone={look.tone} size={TILE_SIZE} />
      <View className="flex-1" accessibilityLiveRegion="polite">
        <Text role="overline" color="ink-soft" uppercase>
          {ATTENDANCE_TITLE}
        </Text>
        <Text role="body" className="font-sans-semibold">
          {summary.headline}
        </Text>
        {summary.detail ? (
          <Text role="bodySm" color="ink-soft" tabular>
            {summary.detail}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
