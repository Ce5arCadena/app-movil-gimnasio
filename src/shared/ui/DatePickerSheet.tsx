import { useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { buildMonthWeeks, formatMonth, getMonthOf, getNextMonth, getPreviousMonth } from '../lib';
import { duration, useScaledSize } from '../theme';
import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import { DatePickerDay } from './DatePickerDay';
import { MonthNavigator } from './MonthNavigator';
import { Text } from './Text';
import { CANCEL_LABEL, WEEKDAY_LABELS } from './ui-constants';

// En tabletas las celdas cuadradas crecerían sin medida: el calendario se centra con un ancho máximo.
const MAX_CALENDAR_WIDTH = 440;
const CONFIRM_LABEL = 'Elegir fecha';

type DatePickerContentProps = {
  title: string;
  value: string;
  today: string;
  onConfirm: (date: string) => void;
  onCancel: () => void;
};

// Vive solo mientras la hoja está abierta: cada apertura empieza en el mes de la fecha actual.
function DatePickerContent({ title, value, today, onConfirm, onCancel }: DatePickerContentProps) {
  const scaled = useScaledSize();
  const [draft, setDraft] = useState(value);
  const [month, setMonth] = useState(getMonthOf(value));
  const todayMonth = getMonthOf(today);
  const monthLabel = formatMonth(month);

  // Con función, dos toques seguidos avanzan dos meses en lugar de repetir el mismo.
  function goToPrevious() {
    setMonth(getPreviousMonth);
  }

  // Más allá del mes de hoy solo hay días futuros.
  function goToNext() {
    setMonth((current) => (current < todayMonth ? getNextMonth(current) : current));
  }

  return (
    <>
      <Text role="cardTitle" accessibilityRole="header">
        {title}
      </Text>
      <View className="w-full gap-sm self-center" style={{ maxWidth: scaled(MAX_CALENDAR_WIDTH) }}>
        <MonthNavigator
          label={monthLabel}
          canGoNext={month < todayMonth}
          onPrevious={goToPrevious}
          onNext={goToNext}
        />
        {/* Los nombres de los días se repiten en la etiqueta de cada celda: se ocultan al lector. */}
        <View
          className="flex-row"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {WEEKDAY_LABELS.map((label) => (
            <View key={label} className="flex-1 items-center">
              <Text role="caption" color="ink-soft" className="font-sans-semibold">
                {label}
              </Text>
            </View>
          ))}
        </View>
        {/* La clave reinicia el fundido al cambiar de mes; sin desplazamiento para poder elegir enseguida. */}
        <Animated.View key={month} entering={FadeIn.duration(duration.fast)}>
          {buildMonthWeeks(month).map((week, weekIndex) => (
            <View key={weekIndex} className="flex-row">
              {week.map((date, cellIndex) => (
                <DatePickerDay
                  key={cellIndex}
                  date={date}
                  selectedDate={draft}
                  today={today}
                  monthLabel={monthLabel}
                  onSelect={setDraft}
                />
              ))}
            </View>
          ))}
        </Animated.View>
      </View>
      <View className="gap-sm">
        <Button label={CONFIRM_LABEL} onPress={() => onConfirm(draft)} />
        <Button label={CANCEL_LABEL} variant="secondary" onPress={onCancel} />
      </View>
    </>
  );
}

export type DatePickerSheetProps = {
  visible: boolean;
  title: string;
  // Fecha elegida hasta ahora ('AAAA-MM-DD').
  value: string;
  // Fecha de hoy ('AAAA-MM-DD'): los días posteriores no se pueden elegir.
  today: string;
  onConfirm: (date: string) => void;
  onCancel: () => void;
};

// Selector de fecha en una hoja inferior: calendario del mes con navegación y botón para confirmar.
export function DatePickerSheet({
  visible,
  title,
  value,
  today,
  onConfirm,
  onCancel,
}: DatePickerSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onCancel}>
      <DatePickerContent
        title={title}
        value={value}
        today={today}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </BottomSheet>
  );
}
