import { View } from 'react-native';

import { Button, ErrorMessage, Text } from '@/shared/ui';

import { describeAttendance, getAttendanceAction } from '../attendance-state';
import { useMarkAttendance } from '../hooks/useMarkAttendance';
import { CHECK_IN_LABEL, CHECK_OUT_LABEL } from '../messages';
import type { AttendanceAction, AttendanceToday } from '../types';

const ACTION_LABELS: Record<AttendanceAction, string> = {
  'check-in': CHECK_IN_LABEL,
  'check-out': CHECK_OUT_LABEL,
};

export type TodayAttendanceProps = {
  today: AttendanceToday;
};

// El estado de hoy y, si corresponde, el botón para marcar entrada o salida.
export function TodayAttendance({ today }: TodayAttendanceProps) {
  const { mark, isMarking, notice, errorMessage } = useMarkAttendance(today);
  const summary = describeAttendance(today);
  const action = getAttendanceAction(today);

  return (
    <>
      <Text role="body">{summary.headline}</Text>
      {summary.detail ? (
        <Text role="bodySm" color="ink-soft">
          {summary.detail}
        </Text>
      ) : null}
      {notice ? (
        <View accessibilityRole="alert" accessibilityLiveRegion="polite">
          <Text role="bodySm" color="ink-soft">
            {notice}
          </Text>
        </View>
      ) : null}
      {errorMessage ? <ErrorMessage message={errorMessage} /> : null}
      {action ? (
        <Button label={ACTION_LABELS[action]} onPress={() => mark(action)} isLoading={isMarking} />
      ) : null}
    </>
  );
}
