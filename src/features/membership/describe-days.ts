import { EXPIRES_TODAY_MESSAGE } from './messages';
import type { Membership } from './types';

function formatDays(count: number): string {
  return count === 1 ? '1 día' : `${count} días`;
}

// Los días ya vienen calculados por el servidor: aquí solo se convierten en texto.
export function describeDays(membership: Membership): string {
  switch (membership.status) {
    case 'active':
      if (membership.days_remaining === 0) {
        return EXPIRES_TODAY_MESSAGE;
      }
      return `Te quedan ${formatDays(membership.days_remaining)}`;
    case 'upcoming':
      return `Empieza en ${formatDays(membership.days_until_start)}`;
    case 'expired':
      return `Venció hace ${formatDays(membership.days_since_expired)}`;
  }
}
