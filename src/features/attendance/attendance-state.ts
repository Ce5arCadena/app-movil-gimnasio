import { formatTime } from '@/shared/lib';

import {
  CHECKED_IN_MESSAGE,
  CHECKED_OUT_MESSAGE,
  NO_ACTIVE_MEMBERSHIP_MESSAGE,
  NOT_MARKED_MESSAGE,
} from './messages';
import type { AttendanceAction, AttendanceToday } from './types';

export type AttendanceSummary = {
  headline: string;
  // Las horas de la marca, tal como llegan; null si todavía no hay ninguna.
  detail: string | null;
};

// Qué botón ofrecer. El servidor ya decidió el estado y si hay membresía vigente: aquí no se recalcula.
export function getAttendanceAction(today: AttendanceToday): AttendanceAction | null {
  switch (today.status) {
    case 'not_marked':
      return today.has_active_membership ? 'check-in' : null;
    case 'checked_in':
      return 'check-out';
    case 'checked_out':
      return null;
  }
}

export function describeAttendance(today: AttendanceToday): AttendanceSummary {
  switch (today.status) {
    case 'not_marked':
      if (!today.has_active_membership) {
        return { headline: NO_ACTIVE_MEMBERSHIP_MESSAGE, detail: null };
      }
      return { headline: NOT_MARKED_MESSAGE, detail: null };
    case 'checked_in':
      return {
        headline: CHECKED_IN_MESSAGE,
        detail: `Entrada: ${formatTime(today.check_in_at)}`,
      };
    case 'checked_out':
      return {
        headline: CHECKED_OUT_MESSAGE,
        detail: `Entrada: ${formatTime(today.check_in_at)} · Salida: ${formatTime(today.check_out_at)}`,
      };
  }
}
