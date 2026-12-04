import { useQuery } from '@tanstack/react-query';

import { getAttendanceMonth } from '../api';

export const ATTENDANCE_MONTH_KEY = ['attendance', 'month'];

// month: 'AAAA-MM'. Cada mes tiene su consulta: mientras llega uno nuevo no hay dato, así el título y el
// contenido nunca muestran meses distintos.
export function useAttendanceMonth(month: string) {
  return useQuery({
    queryKey: [...ATTENDANCE_MONTH_KEY, month],
    queryFn: () => getAttendanceMonth(month),
  });
}
