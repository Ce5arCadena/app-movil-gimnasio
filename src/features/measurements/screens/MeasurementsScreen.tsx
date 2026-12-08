import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { isApiError } from '@/core/api';
import { useMotion } from '@/shared/theme';
import {
  Banner,
  ErrorState,
  ExtendedFab,
  RETRY_LABEL,
  ScreenHeader,
  ScrollScreen,
  Toast,
} from '@/shared/ui';

import { EmptyMeasurements } from '../components/EmptyMeasurements';
import { MeasureChartCard } from '../components/MeasureChartCard';
import { MeasureList } from '../components/MeasureList';
import { MeasurementsSkeleton } from '../components/MeasurementsSkeleton';
import { useMeasurementNotice } from '../hooks/useMeasurementNotice';
import { useMeasurements } from '../hooks/useMeasurements';
import {
  ADD_MEASUREMENT_LABEL,
  MEASUREMENTS_LOAD_ERROR_MESSAGE,
  MEASUREMENTS_LOAD_ERROR_TITLE,
  MEASUREMENTS_STALE_MESSAGE,
  SCREEN_TITLE,
} from '../messages';
import type { ChartMeasure, MeasurementRange } from '../types';

// Con 'Todo' como periodo inicial, una lista vacía significa que no hay ninguna toma (la consulta
// cubre hasta 5 años). Con un periodo corto vacío no se puede saber si hay tomas más antiguas sin
// otra consulta, así que ahí solo se muestra "Sin datos en este rango".
const DEFAULT_RANGE: MeasurementRange = 'all';
const DEFAULT_MEASURE: ChartMeasure = 'weight';
// Desde esta distancia de scroll el botón flotante se reduce a un cuadrado.
const COMPACT_SCROLL_OFFSET = 40;

export type MeasurementsScreenProps = {
  // Abre el formulario para registrar una toma.
  onAdd: () => void;
  // Abre el formulario con una toma propia para editarla.
  onEdit: (id: number) => void;
  // Resultado del formulario al volver (guardada, eliminada...); ver MEASUREMENT_NOTICES.
  notice?: string;
  // Se pide quitar el aviso de la ruta cuando ya se mostró.
  onNoticeShown: () => void;
};

export function MeasurementsScreen({
  onAdd,
  onEdit,
  notice,
  onNoticeShown,
}: MeasurementsScreenProps) {
  const motion = useMotion();
  const noticeLook = useMeasurementNotice(notice, onNoticeShown);
  const [measure, setMeasure] = useState<ChartMeasure>(DEFAULT_MEASURE);
  const [range, setRange] = useState<MeasurementRange>(DEFAULT_RANGE);
  const [isFabCompact, setIsFabCompact] = useState(false);
  const { data, error, isPending, isPlaceholderData, isRefetchError, refetch } =
    useMeasurements(range);

  // Mientras llegan las tomas del periodo nuevo, `data` aún es el del anterior: no es "vacío".
  const isEmpty = data !== undefined && data.length === 0 && range === 'all' && !isPlaceholderData;
  const hasMeasurements = data !== undefined && !isEmpty;

  function handleScroll(offsetY: number) {
    setIsFabCompact(offsetY > COMPACT_SCROLL_OFFSET);
  }

  function renderContent() {
    if (isPending) {
      return <MeasurementsSkeleton />;
    }
    // Ya no está cargando y no hay dato: falló.
    if (data === undefined) {
      return (
        <ErrorState
          title={MEASUREMENTS_LOAD_ERROR_TITLE}
          message={isApiError(error) ? error.message : MEASUREMENTS_LOAD_ERROR_MESSAGE}
          onRetry={refetch}
          layout="inline"
        />
      );
    }
    if (isEmpty) {
      return <EmptyMeasurements onAdd={onAdd} />;
    }
    return (
      <>
        <Animated.View entering={motion.enter(0)}>
          <MeasureChartCard
            measurements={data}
            measure={measure}
            onMeasureChange={setMeasure}
            range={range}
            onRangeChange={setRange}
            isLoading={isPlaceholderData}
          />
        </Animated.View>
        <MeasureList measurements={data} isLoading={isPlaceholderData} onEdit={onEdit} />
      </>
    );
  }

  return (
    // El botón flota fuera del scroll, igual que en el inicio y en Asistencia.
    <View className="flex-1">
      <ScrollScreen bottom={hasMeasurements ? 'fab' : 'tabs'} onScroll={handleScroll}>
        <ScreenHeader title={SCREEN_TITLE} />
        {/* Falló al refrescar: se conserva el último dato conocido, pero se avisa que puede estar viejo. */}
        {isRefetchError && data !== undefined ? (
          <Banner
            tone="warning"
            message={MEASUREMENTS_STALE_MESSAGE}
            actionLabel={RETRY_LABEL}
            onAction={() => refetch()}
          />
        ) : null}
        {renderContent()}
      </ScrollScreen>
      {noticeLook ? <Toast message={noticeLook.message} tone={noticeLook.tone} /> : null}
      {hasMeasurements ? (
        <ExtendedFab
          label={ADD_MEASUREMENT_LABEL}
          icon="plus"
          isCompact={isFabCompact}
          onPress={onAdd}
        />
      ) : null}
    </View>
  );
}
