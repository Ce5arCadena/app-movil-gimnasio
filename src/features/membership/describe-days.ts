import { EXPIRES_TODAY_MESSAGE } from './messages';
import type { Membership } from './types';

function formatDays(count: number): string {
  return count === 1 ? '1 día' : `${count} días`;
}

export type DaysParts = {
  before: string;
  count: string;
  after: string;
};

const FIRST_NUMBER = /^(.*?)(\d+)(.*)$/;

// Parte el texto de días solo para la tipografía ("Te quedan" / "19" / "días"). Sin número devuelve null.
export function splitDaysText(text: string): DaysParts | null {
  const match = FIRST_NUMBER.exec(text);
  if (match === null) {
    return null;
  }
  const [, before = '', count = '', after = ''] = match;
  return { before: before.trim(), count, after: after.trim() };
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
