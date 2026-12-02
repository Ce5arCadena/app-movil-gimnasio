import { isApiError } from '@/core/api';
import { Card, ErrorState, LoadingIndicator, Text } from '@/shared/ui';

import { useAttendanceToday } from '../hooks/useAttendanceToday';
import { ATTENDANCE_LOAD_ERROR_MESSAGE, ATTENDANCE_TITLE } from '../messages';
import { TodayAttendance } from './TodayAttendance';

// Consulta propia, independiente de la membresía: si falla, el resto del inicio sigue visible.
export function AttendanceCard() {
  const { data, error, isPending, refetch } = useAttendanceToday();

  function renderContent() {
    if (isPending) {
      return <LoadingIndicator />;
    }
    // Ya no está cargando y no hay dato: la consulta falló.
    if (data === undefined) {
      const message = isApiError(error) ? error.message : ATTENDANCE_LOAD_ERROR_MESSAGE;
      return <ErrorState message={message} onRetry={refetch} />;
    }
    return <TodayAttendance today={data} />;
  }

  return (
    <Card>
      <Text variant="heading">{ATTENDANCE_TITLE}</Text>
      {renderContent()}
    </Card>
  );
}
