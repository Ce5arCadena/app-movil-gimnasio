import { padTwoDigits } from './pad-two-digits';

// Todo se calcula con el texto 'AAAA-MM' y fechas UTC: nunca con la zona del teléfono.
const MONTH_PATTERN = /^(\d{4})-(\d{2})$/;
const MONTH_TEXT_LENGTH = 7;
const MONTHS_PER_YEAR = 12;
const DAYS_PER_WEEK = 7;
const SUNDAY = 0;

// null es un hueco: días de la semana que pertenecen a otro mes. Cada día es su fecha 'AAAA-MM-DD'.
type MonthWeek = (string | null)[];

function parseMonth(month: string): { year: number; monthNumber: number } | null {
  const match = MONTH_PATTERN.exec(month);
  if (!match) return null;
  const year = Number(match[1]);
  const monthNumber = Number(match[2]);
  if (monthNumber < 1 || monthNumber > MONTHS_PER_YEAR) return null;
  return { year, monthNumber };
}

// Si el mes no es válido se devuelve tal cual, igual que en format-date.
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

function splitIntoWeeks(cells: (string | null)[]): MonthWeek[] {
  const weeks: MonthWeek[] = [];
  for (let start = 0; start < cells.length; start += DAYS_PER_WEEK) {
    const week = cells.slice(start, start + DAYS_PER_WEEK);
    while (week.length < DAYS_PER_WEEK) {
      week.push(null);
    }
    weeks.push(week);
  }
  return weeks;
}

/** Semanas de lunes a domingo con las fechas del mes y huecos antes y después. Un mes inválido no tiene semanas. */
export function buildMonthWeeks(month: string): MonthWeek[] {
  const parsed = parseMonth(month);
  if (!parsed) return [];

  const cells: (string | null)[] = Array<string | null>(
    countLeadingBlanks(parsed.year, parsed.monthNumber),
  ).fill(null);
  const daysInMonth = countDaysInMonth(parsed.year, parsed.monthNumber);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(`${month}-${padTwoDigits(day)}`);
  }
  return splitIntoWeeks(cells);
}
