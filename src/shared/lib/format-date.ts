const MONTH_NAMES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
const SHORT_MONTH_LENGTH = 3;

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTH_PATTERN = /^(\d{4})-(\d{2})$/;

const DAYS_PER_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const FEBRUARY = 2;

function findMonthName(month: string): string | undefined {
  return MONTH_NAMES[Number(month) - 1];
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function isValidDay(year: number, month: number, day: number): boolean {
  const leapDay = month === FEBRUARY && isLeapYear(year) ? 1 : 0;
  const daysInMonth = (DAYS_PER_MONTH[month - 1] ?? 0) + leapDay;
  return day >= 1 && day <= daysInMonth;
}

// Las fechas se parten como texto: new Date(string) dependería de la zona del teléfono.
// Si la entrada no es válida se devuelve tal cual, para no ocultar el dato ni romper la pantalla.

/** 'AAAA-MM-DD' -> "12 nov 2026". */
export function formatDate(date: string): string {
  const match = DATE_PATTERN.exec(date);
  if (!match) return date;
  const [, year = '', month = '', day = ''] = match;
  const monthName = findMonthName(month);
  if (!monthName) return date;
  if (!isValidDay(Number(year), Number(month), Number(day))) return date;
  return `${Number(day)} ${monthName.slice(0, SHORT_MONTH_LENGTH)} ${year}`;
}

/** 'AAAA-MM' -> "noviembre 2026". */
export function formatMonth(month: string): string {
  const match = MONTH_PATTERN.exec(month);
  if (!match) return month;
  const [, year = '', monthNumber = ''] = match;
  const monthName = findMonthName(monthNumber);
  if (!monthName) return month;
  return `${monthName} ${year}`;
}
