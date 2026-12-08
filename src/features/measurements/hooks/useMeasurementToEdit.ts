import { useState } from 'react';

import type { Measurement } from '../types';
import { useMeasurements } from './useMeasurements';

// 'Todo' es el periodo con el que la pantalla de Medidas abre, así que casi siempre la lista ya está
// en caché y el formulario no espera.
const LOOKUP_RANGE = 'all';

// Busca la toma por id. Se queda con la última que vio: al guardar o eliminar, el refresco de la lista
// ya no la trae (o la trae cambiada) y el formulario no debe sustituirse por "no existe" antes de salir.
export function useMeasurementToEdit(id: number) {
  const { data, error, isPending, refetch } = useMeasurements(LOOKUP_RANGE);
  const [lastSeen, setLastSeen] = useState<Measurement | undefined>(undefined);

  const found = data?.find((measurement) => measurement.id === id);
  if (found !== undefined && found !== lastSeen) {
    setLastSeen(found);
  }

  return {
    measurement: found ?? lastSeen,
    isLoaded: data !== undefined,
    error,
    isPending,
    refetch,
  };
}
