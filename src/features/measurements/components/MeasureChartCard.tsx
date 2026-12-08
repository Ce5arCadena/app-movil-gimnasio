import { View } from 'react-native';

import { useScaledSize } from '@/shared/theme';
import { Card, Segmented, Skeleton, Text } from '@/shared/ui';

import { CHART_MEASURE_OPTIONS } from '../chart-options';
import { describeChart } from '../describe-measurement';
import {
  buildChartSeries,
  formatMetricValue,
  getLatestPoint,
  METRIC_BY_CHART_MEASURE,
} from '../measurement-format';
import {
  CHART_MEASURE_LABELS,
  LOADING_MEASUREMENTS_LABEL,
  MEASURE_SELECTOR_LABEL,
  METRIC_UNITS,
  NO_RANGE_DATA_MESSAGE,
  RANGE_LABELS,
} from '../messages';
import type { ChartMeasure, Measurement, MeasurementRange } from '../types';
import { LatestValue } from './LatestValue';
import { RangeSelector } from './RangeSelector';
import { CHART_HEIGHT, TrendChart } from './TrendChart';

// Alto del esqueleto de la cifra mientras llega otro periodo.
const FIGURE_HEIGHT = 54;

export type MeasureChartCardProps = {
  measurements: Measurement[];
  measure: ChartMeasure;
  onMeasureChange: (measure: ChartMeasure) => void;
  range: MeasurementRange;
  onRangeChange: (range: MeasurementRange) => void;
  // Llegan las tomas del periodo elegido: el selector sigue a la vista y la gráfica espera.
  isLoading: boolean;
};

// Tarjeta de la gráfica. Orden de lectura: qué medida, su último valor, su evolución y el periodo.
export function MeasureChartCard({
  measurements,
  measure,
  onMeasureChange,
  range,
  onRangeChange,
  isLoading,
}: MeasureChartCardProps) {
  const scaled = useScaledSize();
  const metric = METRIC_BY_CHART_MEASURE[measure];
  const unit = METRIC_UNITS[metric];
  const series = buildChartSeries(measurements, measure);
  const latestPoint = getLatestPoint(series);
  const latestValue = latestPoint ? formatMetricValue(metric, latestPoint.value) : null;
  const latestDate = latestPoint ? latestPoint.label : null;

  function renderPlot() {
    if (series.length === 0) {
      return (
        <View
          className="items-center justify-center rounded-lg border-[1.5px] border-dashed border-border"
          style={{ height: scaled(CHART_HEIGHT) }}
        >
          <Text role="bodySm" color="ink-soft">
            {NO_RANGE_DATA_MESSAGE}
          </Text>
        </View>
      );
    }
    return <TrendChart key={`${measure}-${range}`} series={series} metric={metric} unit={unit} />;
  }

  function renderFigureAndPlot() {
    if (isLoading) {
      return (
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={LOADING_MEASUREMENTS_LABEL}
          className="gap-md"
        >
          <Skeleton height={scaled(FIGURE_HEIGHT)} />
          <Skeleton height={scaled(CHART_HEIGHT)} />
        </View>
      );
    }
    const summary = describeChart({
      measureLabel: CHART_MEASURE_LABELS[measure],
      rangeLabel: RANGE_LABELS[range],
      latest:
        latestValue && latestDate ? { value: `${latestValue} ${unit}`, date: latestDate } : null,
    });
    return (
      <View accessible accessibilityRole="image" accessibilityLabel={summary} className="gap-md">
        <LatestValue value={latestValue} unit={unit} date={latestDate} />
        {renderPlot()}
      </View>
    );
  }

  return (
    <Card elevation="e2">
      <View className="gap-md">
        <Segmented
          options={CHART_MEASURE_OPTIONS}
          value={measure}
          onChange={onMeasureChange}
          accessibilityLabel={MEASURE_SELECTOR_LABEL}
        />
        {renderFigureAndPlot()}
        <RangeSelector value={range} onChange={onRangeChange} />
      </View>
    </Card>
  );
}
