import { isApiError } from '@/core/api';
import { formatMonth } from '@/shared/lib';
import { EmptyState, ErrorState, LoadingIndicator, Screen, Text } from '@/shared/ui';

import {
  buildMonthGrid,
  describeAttendanceDay,
  describeVisits,
  getMonthOf,
} from '../attendance-month';
import { MonthAttendance } from '../components/MonthAttendance';
import { MonthNavigator } from '../components/MonthNavigator';
import { useAttendanceMonth } from '../hooks/useAttendanceMonth';
import { useAttendanceToday } from '../hooks/useAttendanceToday';
import { useMonthNavigation } from '../hooks/useMonthNavigation';
import {
  ATTENDANCE_LOAD_ERROR_MESSAGE,
  ATTENDANCE_STALE_MESSAGE,
  MONTH_LOAD_ERROR_MESSAGE,
  MONTH_TITLE,
  NO_ATTENDANCE_MESSAGE,
} from '../messages';
import type { AttendanceMonth } from '../types';

type MonthContentProps = {
  // Fecha de hoy del gimnasio ('AAAA-MM-DD'), tal como la entrega el servidor.
  today: string;
};

type LoadErrorProps = {
  error: unknown;
  fallbackMessage: string;
  onRetry: () => void;
};

function LoadError({ error, fallbackMessage, onRetry }: LoadErrorProps) {
  const message = isApiError(error) ? error.message : fallbackMessage;
  return <ErrorState message={message} onRetry={onRetry} />;
}

function MonthContent({ today }: MonthContentProps) {
  const { month, canGoNext, goToPrevious, goToNext } = useMonthNavigation(getMonthOf(today));
  const { data, error, isPending, isRefetchError, refetch } = useAttendanceMonth(month);

  function renderMonth() {
    if (isPending) {
      return <LoadingIndicator />;
    }
    // Ya no está cargando y no hay dato: falló (un mes inválido, 422, se trata igual).
    if (data === undefined) {
      return (
        <LoadError error={error} fallbackMessage={MONTH_LOAD_ERROR_MESSAGE} onRetry={refetch} />
      );
    }
    return (
      <>
        {renderDays(data)}
        {/* Falló al refrescar: se conserva el último dato conocido, pero se avisa que puede estar viejo. */}
        {isRefetchError ? (
          <ErrorState message={ATTENDANCE_STALE_MESSAGE} onRetry={refetch} layout="inline" />
        ) : null}
      </>
    );
  }

  function renderDays(attendance: AttendanceMonth) {
    if (attendance.days.length === 0) {
      return <EmptyState message={NO_ATTENDANCE_MESSAGE} />;
    }
    return (
      <MonthAttendance
        visitsLabel={describeVisits(attendance.visits)}
        weeks={buildMonthGrid(attendance.month, attendance.days, today)}
        days={attendance.days.map(describeAttendanceDay)}
      />
    );
  }

  return (
    <>
      <MonthNavigator
        label={formatMonth(month)}
        canGoNext={canGoNext}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
      {renderMonth()}
    </>
  );
}

// El mes actual y "hoy" salen del estado de hoy del servidor: no se calculan con el reloj del teléfono.
function TodayGate() {
  const { data, error, isPending, refetch } = useAttendanceToday();

  if (isPending) {
    return <LoadingIndicator />;
  }
  if (data === undefined) {
    return (
      <LoadError error={error} fallbackMessage={ATTENDANCE_LOAD_ERROR_MESSAGE} onRetry={refetch} />
    );
  }
  return <MonthContent today={data.date} />;
}

export function AttendanceMonthScreen() {
  return (
    <Screen bottom="tabs">
      <Text role="screenTitle">{MONTH_TITLE}</Text>
      <TodayGate />
    </Screen>
  );
}
