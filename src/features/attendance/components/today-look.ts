import type { IconName, IconTileTone } from '@/shared/ui';

import type { AttendanceToday } from '../types';

export type TodayLook = {
  icon: IconName;
  tone: IconTileTone;
};

// Ícono y tono del estado de hoy. Solo presentación: el estado ya lo decidió el servidor.
export function getTodayLook(today: AttendanceToday): TodayLook {
  switch (today.status) {
    case 'not_marked':
      if (!today.has_active_membership) {
        return { icon: 'warning', tone: 'warning' };
      }
      return { icon: 'enter', tone: 'accent' };
    case 'checked_in':
      return { icon: 'clock', tone: 'accent' };
    case 'checked_out':
      return { icon: 'check', tone: 'success' };
  }
}
