import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useMotion, useScaledSize } from '@/shared/theme';
import { Text, WEEKDAY_LABELS } from '@/shared/ui';

import type { CalendarWeek } from '../attendance-month';
import { LEGEND_ATTENDED_LABEL, LEGEND_TODAY_LABEL } from '../messages';
import { CalendarDay } from './CalendarDay';

// En tabletas las celdas cuadradas crecerían sin medida: el calendario se centra con un ancho máximo.
const MAX_CALENDAR_WIDTH = 440;
const LEGEND_MARK_SIZE = 10;
// Cabecera de días y leyenda repiten lo que ya dice cada día: se ocultan al lector de pantalla.
const DECORATIVE = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;

type LegendItemProps = {
  label: string;
  markClass: string;
};

function LegendItem({ label, markClass }: LegendItemProps) {
  const scaled = useScaledSize();
  const size = scaled(LEGEND_MARK_SIZE);

  return (
    <View className="flex-row items-center gap-xs">
      <View className={`rounded-sm ${markClass}`} style={{ width: size, height: size }} />
      <Text role="caption" color="ink-soft">
        {label}
      </Text>
    </View>
  );
}

export type MonthCalendarProps = {
  // Mes y año en texto ("noviembre 2026"); también indica cuándo cambió de mes.
  monthLabel: string;
  weeks: CalendarWeek[];
};

export function MonthCalendar({ monthLabel, weeks }: MonthCalendarProps) {
  const scaled = useScaledSize();
  const motion = useMotion();

  return (
    <View className="w-full gap-sm self-center" style={{ maxWidth: scaled(MAX_CALENDAR_WIDTH) }}>
      <View className="flex-row" {...DECORATIVE}>
        {WEEKDAY_LABELS.map((label) => (
          <View key={label} className="flex-1 items-center">
            <Text role="caption" color="ink-soft" className="font-sans-semibold">
              {label}
            </Text>
          </View>
        ))}
      </View>
      {/* La clave reinicia la entrada al cambiar de mes. */}
      <Animated.View key={monthLabel} entering={motion.enter(0)}>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} className="flex-row">
            {week.map((cell, cellIndex) => (
              <CalendarDay key={cellIndex} cell={cell} monthLabel={monthLabel} />
            ))}
          </View>
        ))}
      </Animated.View>
      <View className="flex-row flex-wrap gap-md px-xs" {...DECORATIVE}>
        <LegendItem label={LEGEND_ATTENDED_LABEL} markClass="bg-primary" />
        <LegendItem label={LEGEND_TODAY_LABEL} markClass="border-2 border-focus" />
      </View>
    </View>
  );
}
