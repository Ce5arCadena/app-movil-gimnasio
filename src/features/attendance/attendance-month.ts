import { buildMonthWeeks, formatDate } from '@/shared/lib';

import { describeCheckIn, describeCheckOut } from './attendance-state';
import { DAY_ATTENDED_LABEL, DAY_TODAY_LABEL, VISIT_WORD, VISITS_WORD } from './messages';
import type { AttendanceDay } from './types';

type CalendarDayInfo = {
  day: number;
  isAttended: boolean;
  isToday: boolean;
  // Después de hoy: aún no hay asistencia posible.
  isFuture: boolean;
};

// null es un hueco: días de la semana de otro mes.
export type CalendarCell = CalendarDayInfo | null;
export type CalendarWeek = CalendarCell[];

// complete: con salida. missing: día pasado sin salida. inside: hoy, todavía sin salida.
export type DayStatus = 'complete' | 'missing' | 'inside';

export type DayDescription = {
  date: string;
  checkIn: string;
  // null cuando no hay hora de salida que mostrar.
  checkOut: string | null;
  status: DayStatus;
};

/**
 * Cuadrícula del mes en semanas de lunes a domingo, con huecos antes y después.
 * `today` es la fecha de hoy del gimnasio ('AAAA-MM-DD'), tal como la entrega el servidor.
 */
export function buildMonthGrid(
  month: string,
  attendedDays: AttendanceDay[],
  today: string,
): CalendarWeek[] {
  const attendedDates = new Set(attendedDays.map((attended) => attended.date));

  return buildMonthWeeks(month).map((week) =>
    week.map((date) => {
      if (date === null) {
        return null;
      }
      return {
        day: Number(date.slice(-2)),
        isAttended: attendedDates.has(date),
        isToday: date === today,
        // 'AAAA-MM-DD' se ordena igual como texto que como fecha.
        isFuture: date > today,
      };
    }),
  );
}

/** 1 -> "visita"; 0 o más de una -> "visitas". */
export function getVisitsWord(visits: number): string {
  return visits === 1 ? VISIT_WORD : VISITS_WORD;
}

/** Texto para lector de pantalla: '12 de noviembre 2026', con ', asistió' y ', hoy' si corresponde. */
export function describeCalendarDay(cell: CalendarDayInfo, monthLabel: string): string {
  const parts = [`${cell.day} de ${monthLabel}`];
  if (cell.isAttended) parts.push(DAY_ATTENDED_LABEL);
  if (cell.isToday) parts.push(DAY_TODAY_LABEL);
  return parts.join(', ');
}

// Que haya salida o no lo decide el servidor (without_check_out): aquí solo se convierte en estado.
function getDayStatus(day: AttendanceDay): DayStatus {
  if (day.without_check_out) {
    return 'missing';
  }
  return day.check_out_at === null ? 'inside' : 'complete';
}

export function describeAttendanceDay(day: AttendanceDay): DayDescription {
  return {
    date: formatDate(day.date),
    checkIn: describeCheckIn(day.check_in_at),
    checkOut: day.check_out_at === null ? null : describeCheckOut(day.check_out_at),
    status: getDayStatus(day),
  };
}
