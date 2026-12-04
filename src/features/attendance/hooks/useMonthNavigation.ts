import { useState } from 'react';

import { getNextMonth, getPreviousMonth } from '../attendance-month';

// currentMonth: el mes actual del gimnasio ('AAAA-MM'), derivado de la fecha de hoy que da el servidor.
// Hacia atrás no hay límite: el contrato acepta cualquier mes y uno sin asistencias llega vacío.
// Hacia adelante se llega como máximo al mes actual: más allá nunca hay asistencias.
export function useMonthNavigation(currentMonth: string) {
  // null significa "el mes actual", que sigue a `currentMonth` si este cambia (medianoche del gimnasio).
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const month = selectedMonth ?? currentMonth;
  // 'AAAA-MM' se ordena igual como texto que como fecha.
  const canGoNext = month < currentMonth;

  // Con función, dos toques seguidos avanzan dos meses en lugar de repetir el mismo.
  function goToPrevious() {
    setSelectedMonth((selected) => getPreviousMonth(selected ?? currentMonth));
  }

  function goToNext() {
    setSelectedMonth((selected) => {
      const from = selected ?? currentMonth;
      return from < currentMonth ? getNextMonth(from) : from;
    });
  }

  return { month, canGoNext, goToPrevious, goToNext };
}
