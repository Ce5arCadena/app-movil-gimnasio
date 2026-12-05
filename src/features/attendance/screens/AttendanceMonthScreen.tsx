import { View } from 'react-native';

import { LoadingIndicator, ScreenHeader, ScrollScreen } from '@/shared/ui';

import { AttendanceCard } from '../components/AttendanceCard';
import { AttendanceFab } from '../components/AttendanceFab';
import { LoadError } from '../components/LoadError';
import { MonthSection } from '../components/MonthSection';
import { useAttendanceToday } from '../hooks/useAttendanceToday';
import { ATTENDANCE_LOAD_ERROR_MESSAGE, SCREEN_TITLE } from '../messages';

// El mes actual y "hoy" salen del estado de hoy del servidor: no se calculan con el reloj del teléfono.
// Comparte consulta con AttendanceCard y AttendanceFab.
function MonthGate() {
  const { data, error, isPending, refetch } = useAttendanceToday();

  if (isPending) {
    return <LoadingIndicator layout="inline" />;
  }
  if (data === undefined) {
    return (
      <LoadError
        error={error}
        fallbackMessage={ATTENDANCE_LOAD_ERROR_MESSAGE}
        onRetry={refetch}
        layout="inline"
      />
    );
  }
  return <MonthSection today={data.date} />;
}

export function AttendanceMonthScreen() {
  return (
    // El botón y el aviso flotan fuera del scroll, igual que en el inicio.
    <View className="flex-1">
      <ScrollScreen bottom="fab">
        <ScreenHeader title={SCREEN_TITLE} />
        <AttendanceCard />
        <MonthGate />
      </ScrollScreen>
      <AttendanceFab />
    </View>
  );
}
