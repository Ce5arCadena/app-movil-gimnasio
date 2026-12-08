import { View, type LayoutChangeEvent } from 'react-native';

import { Card, Text } from '@/shared/ui';

import type { MeasurementErrors } from '../measurement-errors';
import type { MeasurementFormValues, MeasurementMetric } from '../types';
import { DecimalField } from './DecimalField';

export type MetricsSectionProps = {
  title: string;
  metrics: readonly MeasurementMetric[];
  values: MeasurementFormValues;
  errors: MeasurementErrors;
  onChange: (metric: MeasurementMetric, text: string) => void;
  // Para saber dónde queda la sección dentro del scroll.
  onLayout: (event: LayoutChangeEvent) => void;
};

// Un grupo de medidas bajo su título, cada una con su error junto al campo.
export function MetricsSection({
  title,
  metrics,
  values,
  errors,
  onChange,
  onLayout,
}: MetricsSectionProps) {
  return (
    <View className="gap-sm" onLayout={onLayout}>
      <Text role="overline" color="ink-soft" uppercase accessibilityRole="header">
        {title}
      </Text>
      <Card>
        <View className="gap-md">
          {metrics.map((metric) => (
            <DecimalField
              key={metric}
              metric={metric}
              value={values[metric]}
              error={errors[metric]}
              onChange={onChange}
            />
          ))}
        </View>
      </Card>
    </View>
  );
}
