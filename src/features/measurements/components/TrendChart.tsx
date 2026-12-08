import { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import {
  duration,
  space,
  typeRole,
  useMotion,
  useScaledSize,
  useThemeColor,
  useThemeRole,
} from '@/shared/theme';
import { Text } from '@/shared/ui';

import { buildAxisLabels, formatAxisValue, getYAxisRange } from '../chart-labels';
import { formatMetricValue } from '../measurement-format';
import type { ChartPoint, MeasurementMetric } from '../types';

export const CHART_HEIGHT = 140;
const Y_AXIS_LABEL_WIDTH = 40;
// Aire a la derecha para que la etiqueta de la última fecha no se corte en el borde de la tarjeta.
const RIGHT_RESERVE = space.lg;
const INITIAL_SPACING = space.sm;
const LINE_THICKNESS = 3;
const AREA_OPACITY = 0.22;
const SECTION_COUNT = 2;
const DASH_WIDTH = 3;
const DASH_GAP = 4;
const DATA_POINT_RADIUS = 3.5;
const POINTER_RADIUS = 6;
const POINTER_STRIP_WIDTH = 1;
const POINTER_LABEL_WIDTH = 170;
const POINTER_LABEL_HEIGHT = 36;
// Con muchas tomas los puntos se amontonan: solo se dibuja la línea.
const MAX_VISIBLE_DATA_POINTS = 12;
const Y_LABEL_DIGITS = 1;

export type TrendChartProps = {
  // De la más antigua a la más reciente; al menos un punto.
  series: ChartPoint[];
  metric: MeasurementMetric;
  unit: string;
};

// Línea con área. La gráfica no se lee con el lector de pantalla: quien la usa le pone un resumen y
// la lista de tomas es la alternativa. Al tocar un punto aparece su valor y su fecha. Quien la usa
// le pone `key` (medida y rango) para que la línea se dibuje desde cero al cambiarlos.
export function TrendChart({ series, metric, unit }: TrendChartProps) {
  const { reduce } = useMotion();
  const scaled = useScaledSize();
  const lineColor = useThemeRole('chart1');
  const areaColor = useThemeRole('chart2');
  const borderColor = useThemeColor('border');
  const faintColor = useThemeColor('ink-faint');
  const focusColor = useThemeColor('focus');
  const [availableWidth, setAvailableWidth] = useState(0);

  function handleLayout(event: LayoutChangeEvent) {
    setAvailableWidth(event.nativeEvent.layout.width);
  }

  const axisTextStyle = { ...typeRole.caption, color: faintColor };
  const axisLabels = buildAxisLabels(series);
  const data = series.map((point, index) => ({ value: point.value, label: axisLabels[index] }));
  const yAxis = getYAxisRange(series.map((point) => point.value));
  const chartWidth = availableWidth - scaled(Y_AXIS_LABEL_WIDTH) - RIGHT_RESERVE;

  // La librería entrega (elementos, secundarios, índice) sin tipos útiles: se lee solo el índice.
  function renderPointerLabel(...args: unknown[]) {
    const index = args[2];
    const point = typeof index === 'number' ? series[index] : undefined;
    if (point === undefined) {
      return null;
    }
    return (
      <View className="self-start rounded-md bg-ink px-sm py-xs">
        <Text role="caption" color="bg" tabular>
          {`${formatMetricValue(metric, point.value)} ${unit} · ${point.label}`}
        </Text>
      </View>
    );
  }

  return (
    <View onLayout={handleLayout}>
      {chartWidth > 0 ? (
        <LineChart
          data={data}
          width={chartWidth}
          height={scaled(CHART_HEIGHT)}
          adjustToWidth
          disableScroll
          initialSpacing={INITIAL_SPACING}
          endSpacing={0}
          areaChart
          curved
          isAnimated={!reduce}
          animationDuration={duration.chart}
          color={lineColor}
          thickness={LINE_THICKNESS}
          startFillColor={areaColor}
          endFillColor={areaColor}
          startOpacity={AREA_OPACITY}
          endOpacity={AREA_OPACITY}
          hideDataPoints={series.length > MAX_VISIBLE_DATA_POINTS}
          dataPointsColor={lineColor}
          dataPointsRadius={DATA_POINT_RADIUS}
          noOfSections={SECTION_COUNT}
          rulesType="dashed"
          rulesColor={borderColor}
          dashWidth={DASH_WIDTH}
          dashGap={DASH_GAP}
          yAxisColor="transparent"
          xAxisColor={borderColor}
          yAxisLabelWidth={scaled(Y_AXIS_LABEL_WIDTH)}
          yAxisTextStyle={axisTextStyle}
          xAxisLabelTextStyle={axisTextStyle}
          yAxisOffset={yAxis.offset}
          maxValue={yAxis.maxValue}
          showFractionalValues
          roundToDigits={Y_LABEL_DIGITS}
          formatYLabel={(label) => formatAxisValue(metric, label)}
          pointerConfig={{
            pointerColor: lineColor,
            radius: POINTER_RADIUS,
            pointerStripColor: focusColor,
            pointerStripWidth: POINTER_STRIP_WIDTH,
            persistPointer: true,
            activatePointersOnLongPress: false,
            autoAdjustPointerLabelPosition: true,
            pointerLabelWidth: POINTER_LABEL_WIDTH,
            pointerLabelHeight: POINTER_LABEL_HEIGHT,
            pointerLabelComponent: renderPointerLabel,
          }}
        />
      ) : null}
    </View>
  );
}
