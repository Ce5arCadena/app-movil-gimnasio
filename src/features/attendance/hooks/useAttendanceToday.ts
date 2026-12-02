import { useQuery } from '@tanstack/react-query';

import { getAttendanceToday } from '../api';

export const ATTENDANCE_TODAY_KEY = ['attendance', 'today'];

export function useAttendanceToday() {
  return useQuery({
    queryKey: ATTENDANCE_TODAY_KEY,
    queryFn: getAttendanceToday,
  });
}
