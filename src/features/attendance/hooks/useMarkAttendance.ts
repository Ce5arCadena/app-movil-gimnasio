import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { isApiError } from '@/core/api';

import { markCheckIn, markCheckOut } from '../api';
import { ATTENDANCE_MARK_ERROR_MESSAGE } from '../messages';
import type { AttendanceAction, AttendanceToday } from '../types';
import { ATTENDANCE_MONTH_KEY } from './useAttendanceMonth';
import { ATTENDANCE_TODAY_KEY } from './useAttendanceToday';

const MARK_MUTATION_KEY = ['attendance', 'mark'];
const CONFLICT_STATUS = 409;

// Cada aviso o error se guarda junto al estado de hoy que se veía al producirse: al llegar un estado
// distinto (otro refresco, otro día) ya no corresponde y deja de mostrarse. Un intento nuevo lo borra.
type Feedback = {
  kind: 'notice' | 'error';
  message: string;
  forToday: AttendanceToday | undefined;
};

function sendMark(action: AttendanceAction) {
  if (action === 'check-in') {
    return markCheckIn();
  }
  return markCheckOut();
}

export function useMarkAttendance(today: AttendanceToday) {
  const queryClient = useQueryClient();
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  // Se vuelve a pedir el estado en vez de guardar la respuesta: así una respuesta tardía no
  // reescribe la caché tras cerrar sesión. Devolver la promesa mantiene el botón en carga hasta
  // que llega el estado nuevo.
  function refreshAttendance() {
    // El mes también cambió: se marca vencido y solo se pide de nuevo si su pantalla está abierta.
    queryClient.invalidateQueries({ queryKey: ATTENDANCE_MONTH_KEY });
    return queryClient.invalidateQueries({ queryKey: ATTENDANCE_TODAY_KEY });
  }

  const mutation = useMutation({
    mutationKey: MARK_MUTATION_KEY,
    mutationFn: sendMark,
    onSuccess: refreshAttendance,
    // 409: el estado estaba desfasado (otro dispositivo o doble toque). No es un fallo: se refresca.
    onError: async (error) => {
      if (isApiError(error) && error.status === CONFLICT_STATUS) {
        await refreshAttendance();
      }
    },
  });

  function buildFeedback(error: Error): Feedback {
    const message = isApiError(error) ? error.message : ATTENDANCE_MARK_ERROR_MESSAGE;
    const isConflict = isApiError(error) && error.status === CONFLICT_STATUS;
    return {
      kind: isConflict ? 'notice' : 'error',
      message,
      // Se lee después del refresco del 409, para que el aviso acompañe al estado ya actualizado.
      forToday: queryClient.getQueryData<AttendanceToday>(ATTENDANCE_TODAY_KEY),
    };
  }

  function mark(action: AttendanceAction) {
    // isMutating cambia al instante; isPending solo al redibujar, y dos toques seguidos enviarían dos veces.
    if (queryClient.isMutating({ mutationKey: MARK_MUTATION_KEY }) > 0) {
      return;
    }
    setFeedback(null);
    mutation.mutate(action, { onError: (error) => setFeedback(buildFeedback(error)) });
  }

  const visibleFeedback = feedback?.forToday === today ? feedback : null;

  return {
    mark,
    isMarking: mutation.isPending,
    // El aviso de un 409 se muestra como información; cualquier otro fallo, como error.
    notice: visibleFeedback?.kind === 'notice' ? visibleFeedback.message : null,
    errorMessage: visibleFeedback?.kind === 'error' ? visibleFeedback.message : null,
  };
}
