import { padTwoDigits } from '@/shared/lib';

import type { DateWindow, MeasurementRange } from './types';

// Cada rango se pide a la API con from y to, así 'Todo' y los demás se resuelven igual y no hay que
// filtrar en el cliente. Sin filtros la API solo da 12 meses y 'Todo' no puede pasar de 5 años (422).
// Fechas como texto y aritmética UTC: nunca la zona del teléfono.
const MONTHS_BY_RANGE: Record<MeasurementRange, number> = {
  '3m': 3,
  '6m': 6,
  '12m': 12,
  all: 60,
};

const DATE_PARTS_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toDateText(date: Date): string {
  const year = String(date.getUTCFullYear()).padStart(4, '0');
  return `${year}-${padTwoDigits(date.getUTCMonth() + 1)}-${padTwoDigits(date.getUTCDate())}`;
}

function toUtcDate(dateText: string): Date {
  const match = DATE_PARTS_PATTERN.exec(dateText);
  if (!match) {
    throw new Error(`Fecha inválida: ${dateText}`);
  }
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}

function addDays(dateText: string, days: number): string {
  return toDateText(new Date(toUtcDate(dateText).getTime() + days * MS_PER_DAY));
}

// 31 de mayo menos 3 meses da 28 de febrero, no el 3 de marzo.
function subtractMonths(dateText: string, months: number): string {
  const date = toUtcDate(dateText);
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - months + 1, 0));
  const day = Math.min(date.getUTCDate(), target.getUTCDate());
  target.setUTCDate(day);
  return toDateText(target);
}

/** La fecha del teléfono como 'AAAA-MM-DD'. Solo sirve para ventanas de visualización. */
export function getDeviceToday(): string {
  const now = new Date();
  return `${now.getFullYear()}-${padTwoDigits(now.getMonth() + 1)}-${padTwoDigits(now.getDate())}`;
}

/**
 * Ventana de fechas de un rango. `today` es la fecha del teléfono y no es una regla de negocio:
 * el servidor valida las fechas reales. El fin es mañana para no dejar fuera una toma de hoy si el
 * teléfono va un día atrás del gimnasio, y el inicio avanza un día para que 'Todo' quede bajo 5 años.
 */
export function getRangeWindow(range: MeasurementRange, today: string): DateWindow {
  const to = addDays(today, 1);
  const from = addDays(subtractMonths(to, MONTHS_BY_RANGE[range]), 1);
  return { from, to };
}
