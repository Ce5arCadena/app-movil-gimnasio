import { formatDate, formatDecimal } from '@/shared/lib';

import { METRIC_LABELS, METRIC_UNITS } from './messages';
import {
  MEASUREMENT_METRICS,
  type ChartMeasure,
  type ChartPoint,
  type Measurement,
  type MeasurementMetric,
} from './types';

export const METRIC_BY_CHART_MEASURE: Record<ChartMeasure, MeasurementMetric> = {
  weight: 'weight_kg',
  pulse: 'resting_heart_rate',
  fat: 'body_fat_percent',
};

export type MeasurementEntry = {
  metric: MeasurementMetric;
  label: string;
  // Número ya formateado, sin unidad: "74,5".
  value: string;
  unit: string;
};

/** 74.5 -> "74,5"; 72 -> "72,0"; el pulso es entero: 60 -> "60". */
export function formatMetricValue(metric: MeasurementMetric, value: number): string {
  if (metric === 'resting_heart_rate') {
    return String(value);
  }
  return formatDecimal(value);
}

/** Puntos de la gráfica, de la más antigua a la más reciente, sin las tomas que no traen esa medida. */
export function buildChartSeries(measurements: Measurement[], measure: ChartMeasure): ChartPoint[] {
  const metric = METRIC_BY_CHART_MEASURE[measure];
  const points: ChartPoint[] = [];
  for (const measurement of measurements) {
    const value = measurement[metric];
    if (value !== null) {
      points.push({
        value,
        label: formatDate(measurement.measured_at),
        date: measurement.measured_at,
      });
    }
  }
  return points;
}

/** El último punto de la serie (el más reciente), o null si no hay ninguno. */
export function getLatestPoint(series: ChartPoint[]): ChartPoint | null {
  return series.at(-1) ?? null;
}

/** Solo las medidas registradas de una toma, en el orden del diseño. */
export function listRecordedEntries(measurement: Measurement): MeasurementEntry[] {
  const entries: MeasurementEntry[] = [];
  for (const metric of MEASUREMENT_METRICS) {
    const value = measurement[metric];
    if (value !== null) {
      entries.push({
        metric,
        label: METRIC_LABELS[metric],
        value: formatMetricValue(metric, value),
        unit: METRIC_UNITS[metric],
      });
    }
  }
  return entries;
}

/** La API entrega de la más antigua a la más reciente; la lista de tomas va al revés. */
export function sortNewestFirst(measurements: Measurement[]): Measurement[] {
  return [...measurements].reverse();
}
