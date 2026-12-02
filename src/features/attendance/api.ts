import { api, type ApiSuccess } from '@/core/api';

import type { AttendanceToday } from './types';

export async function getAttendanceToday(): Promise<AttendanceToday> {
  const response = await api.request<ApiSuccess<AttendanceToday>>('GET', '/me/attendance/today');
  return response.data;
}

export async function markCheckIn(): Promise<AttendanceToday> {
  const response = await api.request<ApiSuccess<AttendanceToday>>('POST', '/me/attendance');
  return response.data;
}

export async function markCheckOut(): Promise<AttendanceToday> {
  const response = await api.request<ApiSuccess<AttendanceToday>>(
    'PATCH',
    '/me/attendance/check-out',
  );
  return response.data;
}
