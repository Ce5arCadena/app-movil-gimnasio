import { formatDate } from '@/shared/lib';

import { listRecordedEntries } from './measurement-format';
import {
  CHART_SUMMARY_FALLBACK,
  LAST_RECORD_LABEL,
  NO_RANGE_DATA_MESSAGE,
  NOTE_PREFIX,
  ROW_EDIT_SUFFIX,
  ROW_READ_ONLY_SUFFIX,
} from './messages';
import type { Measurement } from './types';

/** Lo que lee el lector de pantalla en una fila de toma: fecha, quién puede editarla y los valores. */
export function describeMeasurement(measurement: Measurement): string {
  const suffix = measurement.can_edit ? ROW_EDIT_SUFFIX : ROW_READ_ONLY_SUFFIX;
  const parts = [`Toma del ${formatDate(measurement.measured_at)}, ${suffix}`];
  for (const entry of listRecordedEntries(measurement)) {
    parts.push(`${entry.label} ${entry.value} ${entry.unit}`);
  }
  if (measurement.notes) {
    parts.push(`${NOTE_PREFIX}: ${measurement.notes}`);
  }
  return parts.join('. ');
}

export type ChartSummaryInput = {
  measureLabel: string;
  rangeLabel: string;
  // Último valor ya formateado con su unidad ("74,5 kg") y su fecha, o null si no hay puntos.
  latest: { value: string; date: string } | null;
};

/** La gráfica no es legible para el lector de pantalla: este resumen la sustituye. */
export function describeChart({ measureLabel, rangeLabel, latest }: ChartSummaryInput): string {
  const title = `Gráfica de ${measureLabel}, ${rangeLabel}`;
  if (latest === null) {
    return `${title}. ${NO_RANGE_DATA_MESSAGE}.`;
  }
  return `${title}. ${LAST_RECORD_LABEL}: ${latest.value}, ${latest.date}. ${CHART_SUMMARY_FALLBACK}`;
}
