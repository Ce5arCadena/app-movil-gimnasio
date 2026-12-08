import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getMeasurements } from '../api';
import { getDeviceToday, getRangeWindow } from '../measurement-range';
import type { MeasurementRange } from '../types';

export const MEASUREMENTS_KEY = ['measurements'];

// Cada rango tiene su consulta. Llegan de la más antigua a la más reciente. Al cambiar de rango se
// conservan los datos del anterior (`isPlaceholderData`) para que la pantalla no vuelva a cargar entera.
export function useMeasurements(range: MeasurementRange) {
  return useQuery({
    queryKey: [...MEASUREMENTS_KEY, range],
    queryFn: () => getMeasurements(getRangeWindow(range, getDeviceToday())),
    placeholderData: keepPreviousData,
  });
}
