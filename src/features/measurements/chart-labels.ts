import { formatMetricValue } from './measurement-format';
import type { ChartPoint, MeasurementMetric } from './types';

// Más etiquetas en el eje de fechas no caben en una tarjeta de teléfono pequeño.
const MAX_AXIS_LABELS = 4;
// "12 oct 2026" se acorta a "12 oct": el año sale al tocar un punto.
const SHORT_DATE_PARTS = 2;
// El eje vertical deja aire sobre el valor mayor y bajo el menor para que la línea no pegue a los bordes.
const Y_PADDING_RATIO = 0.25;
const MIN_Y_PADDING = 1;

/** "12 oct 2026" -> "12 oct". Un texto que no tiene ese formato se devuelve igual. */
export function shortDateLabel(label: string): string {
  return label.split(' ').slice(0, SHORT_DATE_PARTS).join(' ');
}

/** Etiquetas del eje de fechas: solo algunos puntos llevan texto y el resto va vacío. */
export function buildAxisLabels(series: ChartPoint[]): string[] {
  const step = Math.ceil(series.length / MAX_AXIS_LABELS);
  return series.map((point, index) => (index % step === 0 ? shortDateLabel(point.label) : ''));
}

export type YAxisRange = {
  // Valor donde empieza el eje vertical (no tiene que ser 0: así un peso de 74 kg no queda plano).
  offset: number;
  // Alto del eje, medido desde `offset`.
  maxValue: number;
};

/** Rango del eje vertical para una serie con al menos un valor. */
export function getYAxisRange(values: number[]): YAxisRange {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max((max - min) * Y_PADDING_RATIO, MIN_Y_PADDING);
  const offset = Math.max(0, Math.floor(min - padding));
  const top = Math.ceil(max + padding);
  return { offset, maxValue: top - offset };
}

/** Texto de una marca del eje vertical (la librería la entrega como texto). El pulso es entero. */
export function formatAxisValue(metric: MeasurementMetric, label: string): string {
  const value = Number(label);
  if (Number.isNaN(value)) {
    return label;
  }
  const isWholeNumber = metric === 'resting_heart_rate';
  return formatMetricValue(metric, isWholeNumber ? Math.round(value) : value);
}
