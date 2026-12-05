import Animated from 'react-native-reanimated';

import { formatMonth } from '@/shared/lib';
import { useMotion } from '@/shared/theme';
import { Banner, Card, EmptyState, RETRY_LABEL } from '@/shared/ui';

import { buildMonthGrid, describeAttendanceDay, getMonthOf } from '../attendance-month';
import { useAttendanceMonth } from '../hooks/useAttendanceMonth';
import { useMonthNavigation } from '../hooks/useMonthNavigation';
import {
  ATTENDANCE_STALE_MESSAGE,
  MONTH_LOAD_ERROR_MESSAGE,
  NO_ATTENDANCE_MESSAGE,
} from '../messages';
import { AttendanceDayList } from './AttendanceDayList';
import { LoadError } from './LoadError';
import { MonthCalendar } from './MonthCalendar';
import { MonthCalendarSkeleton } from './MonthCalendarSkeleton';
import { MonthNavigator } from './MonthNavigator';
import { MonthSummary, MonthSummarySkeleton } from './MonthSummary';

export type MonthSectionProps = {
  // Fecha de hoy del gimnasio ('AAAA-MM-DD'), tal como la entrega el servidor.
  today: string;
};

// Visitas, calendario y lista del mes. Cada mes tiene su consulta: el título del navegador cambia
// al instante y el contenido se reemplaza por el esqueleto hasta que llega el mes elegido.
export function MonthSection({ today }: MonthSectionProps) {
  const motion = useMotion();
  const { month, canGoNext, goToPrevious, goToNext } = useMonthNavigation(getMonthOf(today));
  const { data, error, isPending, isRefetchError, refetch } = useAttendanceMonth(month);
  const monthLabel = formatMonth(month);

  function renderSummary() {
    if (isPending) {
      return <MonthSummarySkeleton />;
    }
    if (data === undefined) {
      return null;
    }
    return <MonthSummary visits={data.visits} monthLabel={monthLabel} />;
  }

  function renderCalendar() {
    if (isPending) {
      return <MonthCalendarSkeleton />;
    }
    // Ya no está cargando y no hay dato: falló (un mes inválido, 422, se trata igual).
    if (data === undefined) {
      return (
        <LoadError
          error={error}
          fallbackMessage={MONTH_LOAD_ERROR_MESSAGE}
          onRetry={refetch}
          layout="inline"
        />
      );
    }
    return (
      <MonthCalendar monthLabel={monthLabel} weeks={buildMonthGrid(data.month, data.days, today)} />
    );
  }

  function renderDays() {
    if (data === undefined) {
      return null;
    }
    if (data.days.length === 0) {
      return <EmptyState icon="calendar" message={NO_ATTENDANCE_MESSAGE} layout="inline" />;
    }
    return <AttendanceDayList days={data.days.map(describeAttendanceDay)} />;
  }

  return (
    <>
      {/* Falló al refrescar: se conserva el último dato conocido, pero se avisa que puede estar viejo. */}
      {isRefetchError ? (
        <Banner
          tone="warning"
          message={ATTENDANCE_STALE_MESSAGE}
          actionLabel={RETRY_LABEL}
          onAction={() => refetch()}
        />
      ) : null}
      {renderSummary()}
      <Animated.View entering={motion.enter(1)}>
        <Card elevation="e2">
          <MonthNavigator
            label={monthLabel}
            canGoNext={canGoNext}
            onPrevious={goToPrevious}
            onNext={goToNext}
          />
          {renderCalendar()}
        </Card>
      </Animated.View>
      {renderDays()}
    </>
  );
}
