import { CHART_MEASURE_LABELS, RANGE_LABELS } from './messages';
import type { ChartMeasure, MeasurementRange } from './types';

// Opciones de los selectores, en el orden en que se muestran.
export const CHART_MEASURE_OPTIONS: { value: ChartMeasure; label: string }[] = [
  { value: 'weight', label: CHART_MEASURE_LABELS.weight },
  { value: 'pulse', label: CHART_MEASURE_LABELS.pulse },
  { value: 'fat', label: CHART_MEASURE_LABELS.fat },
];

export const RANGE_OPTIONS: { value: MeasurementRange; label: string }[] = [
  { value: '3m', label: RANGE_LABELS['3m'] },
  { value: '6m', label: RANGE_LABELS['6m'] },
  { value: '12m', label: RANGE_LABELS['12m'] },
  { value: 'all', label: RANGE_LABELS.all },
];
