import { TextField, type IconName } from '@/shared/ui';

import { acceptMetricInput, isWholeNumberMetric } from '../measurement-input';
import { METRIC_LABELS, METRIC_UNITS } from '../messages';
import type { MeasurementMetric } from '../types';

const METRIC_ICONS: Record<MeasurementMetric, IconName> = {
  weight_kg: 'scale',
  resting_heart_rate: 'heart',
  body_fat_percent: 'percent',
  waist_cm: 'tape',
  chest_cm: 'tape',
  hips_cm: 'tape',
  arm_cm: 'tape',
  thigh_cm: 'tape',
};

const WHOLE_NUMBER_PLACEHOLDER = '0';
const DECIMAL_PLACEHOLDER = '0,0';

export type DecimalFieldProps = {
  metric: MeasurementMetric;
  // Texto escrito, con punto como separador decimal.
  value: string;
  error?: string;
  onChange: (metric: MeasurementMetric, text: string) => void;
};

// Campo de una medida con su unidad. Solo deja escribir lo que la API acepta: números, un decimal y
// coma o punto como separador.
export function DecimalField({ metric, value, error, onChange }: DecimalFieldProps) {
  const isWholeNumber = isWholeNumberMetric(metric);

  return (
    <TextField
      label={METRIC_LABELS[metric]}
      icon={METRIC_ICONS[metric]}
      unit={METRIC_UNITS[metric]}
      value={value}
      onChangeText={(text) => onChange(metric, acceptMetricInput(metric, text, value))}
      keyboardType={isWholeNumber ? 'number-pad' : 'decimal-pad'}
      placeholder={isWholeNumber ? WHOLE_NUMBER_PLACEHOLDER : DECIMAL_PLACEHOLDER}
      error={error}
    />
  );
}
