import { isApiError } from '@/core/api';
import { Banner, Card, ErrorState, LoadingIndicator, RETRY_LABEL } from '@/shared/ui';

import { useAttendanceToday } from '../hooks/useAttendanceToday';
import { ATTENDANCE_LOAD_ERROR_MESSAGE, ATTENDANCE_STALE_MESSAGE } from '../messages';
import { TodayAttendance } from './TodayAttendance';

// Consulta propia, independiente de la membresía: si falla, el resto del inicio sigue visible.
export function AttendanceCard() {
  const { data, error, isPending, isRefetchError, refetch } = useAttendanceToday();

  function renderContent() {
    if (isPending) {
      return <LoadingIndicator layout="inline" />;
    }
    // Ya no está cargando y no hay dato: la consulta falló.
    if (data === undefined) {
      const message = isApiError(error) ? error.message : ATTENDANCE_LOAD_ERROR_MESSAGE;
      return <ErrorState message={message} onRetry={refetch} layout="inline" />;
    }
    return (
      <>
        {/* Falló al refrescar: se conserva el último estado conocido, pero se avisa que puede estar viejo. */}
        {isRefetchError ? (
          <Banner
            tone="warning"
            message={ATTENDANCE_STALE_MESSAGE}
            actionLabel={RETRY_LABEL}
            onAction={() => refetch()}
          />
        ) : null}
        <TodayAttendance today={data} />
      </>
    );
  }

  return <Card>{renderContent()}</Card>;
}
