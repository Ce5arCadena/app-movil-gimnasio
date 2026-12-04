import { formatDate } from '@/shared/lib';

import { describeCheckIn, describeCheckOut } from './attendance-state';
import {
  DAY_ATTENDED_LABEL,
  DAY_TODAY_LABEL,
  manyVisitsLabel,
  NO_CHECK_OUT_MESSAGE,
  ONE_VISIT_LABEL,
} from './messages';
import type { AttendanceDay } from './types';

// Todo se calcula con el texto 'AAAA-MM' y fechas UTC: nunca con la zona del teléfono. "Hoy" y el mes
// actual los entrega el servidor.
const MONTH_PATTERN = /^(\d{4})-(\d{2})$/;
const MONTH_TEXT_LENGTH = 7;
const MONTHS_PER_YEAR = 12;
const DAYS_PER_WEEK = 7;
const SUNDAY = 0;

type CalendarDayInfo = {
  day: number;
  isAttended: boolean;
  isToday: boolean;
};

// null es un hueco: días de la semana de otro mes.
export type CalendarCell = CalendarDayInfo | null;
export type CalendarWeek = CalendarCell[];

export type DayDescription = {
  date: string;
  checkIn: string;
  // null cuando todavía no hay salida que contar (hoy) o no se debe mostrar nada.
  checkOut: string | null;
};

function parseMonth(month: string): { year: number; monthNumber: number } | null {
  const match = MONTH_PATTERN.exec(month);
  if (!match) return null;
  const year = Number(match[1]);
  const monthNumber = Number(match[2]);
  if (monthNumber < 1 || monthNumber > MONTHS_PER_YEAR) return null;
  return { year, monthNumber };
}

function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

// Si el mes no es válido se devuelve tal cual, igual que en shared/lib.
function shiftMonth(month: string, delta: number): string {
  const parsed = parseMonth(month);
  if (!parsed) return month;
  const monthsSinceYearZero = parsed.year * MONTHS_PER_YEAR + (parsed.monthNumber - 1) + delta;
  const year = Math.floor(monthsSinceYearZero / MONTHS_PER_YEAR);
  const monthNumber = (monthsSinceYearZero % MONTHS_PER_YEAR) + 1;
  return `${String(year).padStart(4, '0')}-${padTwoDigits(monthNumber)}`;
}

/** '2026-12' -> '2026-11'; '2026-01' -> '2025-12'. */
export function getPreviousMonth(month: string): string {
  return shiftMonth(month, -1);
}

/** '2026-11' -> '2026-12'; '2026-12' -> '2027-01'. */
export function getNextMonth(month: string): string {
  return shiftMonth(month, 1);
}

/** '2026-11-20' -> '2026-11'. */
export function getMonthOf(date: string): string {
  return date.slice(0, MONTH_TEXT_LENGTH);
}

// Lunes = 0 ... domingo = 6.
function countLeadingBlanks(year: number, monthNumber: number): number {
  const firstWeekday = new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
  if (firstWeekday === SUNDAY) {
    return DAYS_PER_WEEK - 1;
  }
  return firstWeekday - 1;
}

function countDaysInMonth(year: number, monthNumber: number): number {
  // El día 0 del mes siguiente es el último de este.
  return new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
}

function splitIntoWeeks(cells: CalendarCell[]): CalendarWeek[] {
  const weeks: CalendarWeek[] = [];
  for (let start = 0; start < cells.length; start += DAYS_PER_WEEK) {
    const week = cells.slice(start, start + DAYS_PER_WEEK);
    while (week.length < DAYS_PER_WEEK) {
      week.push(null);
    }
    weeks.push(week);
  }
  return weeks;
}

/**
 * Cuadrícula del mes en semanas de lunes a domingo, con huecos antes y después.
 * `today` es la fecha de hoy del gimnasio ('AAAA-MM-DD'), tal como la entrega el servidor.
 */
export function buildMonthGrid(
  month: string,
  attendedDays: AttendanceDay[],
  today: string,
): CalendarWeek[] {
  const parsed = parseMonth(month);
  if (!parsed) return [];

  const attendedDates = new Set(attendedDays.map((attended) => attended.date));
  const cells: CalendarCell[] = Array<CalendarCell>(
    countLeadingBlanks(parsed.year, parsed.monthNumber),
  ).fill(null);

  const daysInMonth = countDaysInMonth(parsed.year, parsed.monthNumber);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = `${month}-${padTwoDigits(day)}`;
    cells.push({ day, isAttended: attendedDates.has(date), isToday: date === today });
  }

  return splitIntoWeeks(cells);
}

/** 1 -> "1 visita"; 0 o más de una -> "N visitas". */
export function describeVisits(visits: number): string {
  return visits === 1 ? ONE_VISIT_LABEL : manyVisitsLabel(visits);
}

/** Texto para lector de pantalla: '12', '12, asistió', '12, asistió, hoy'. */
export function describeCalendarDay(cell: CalendarDayInfo): string {
  const parts = [String(cell.day)];
  if (cell.isAttended) parts.push(DAY_ATTENDED_LABEL);
  if (cell.isToday) parts.push(DAY_TODAY_LABEL);
  return parts.join(', ');
}

// Que haya salida o no lo decide el servidor (without_check_out): aquí solo se convierte en texto.
function describeCheckOutOf(day: AttendanceDay): string | null {
  if (day.without_check_out) {
    return NO_CHECK_OUT_MESSAGE;
  }
  if (day.check_out_at === null) {
    return null;
  }
  return describeCheckOut(day.check_out_at);
}

export function describeAttendanceDay(day: AttendanceDay): DayDescription {
  return {
    date: formatDate(day.date),
    checkIn: describeCheckIn(day.check_in_at),
    checkOut: describeCheckOutOf(day),
  };
}
