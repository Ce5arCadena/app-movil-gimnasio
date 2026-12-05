import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { isApiError } from '@/core/api';

import { markCheckIn, markCheckOut } from '../api';
import { ATTENDANCE_MARK_ERROR_MESSAGE } from '../messages';
import type { AttendanceAction, AttendanceToday } from '../types';
import { ATTENDANCE_MONTH_KEY } from './useAttendanceMonth';
import { ATTENDANCE_TODAY_KEY } from './useAttendanceToday';

const MARK_MUTATION_KEY = ['attendance', 'mark'];
const CONFLICT_STATUS = 409;
// Tiempo que el aviso queda visible antes de ocultarse solo.
const FEEDBACK_DURATION_MS = 2800;

// Un 409 se muestra como información; cualquier otro fallo, como error.
export type AttendanceFeedback = {
  tone: 'info' | 'danger';
  message: string;
};

// Cada aviso se guarda junto al estado de hoy que se veía al producirse: al llegar un estado
// distinto (otro refresco, otro día) ya no corresponde y deja de mostrarse. Un intento nuevo lo borra.
type StoredFeedback = AttendanceFeedback & {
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
  const [feedback, setFeedback] = useState<StoredFeedback | null>(null);

  // Es un efecto porque programa un temporizador (y lo limpia al cambiar el aviso o desmontar);
  // no deriva ningún dato.
  useEffect(() => {
    if (feedback === null) {
      return;
    }
    const timer = setTimeout(() => setFeedback(null), FEEDBACK_DURATION_MS);
    return () => clearTimeout(timer);
  }, [feedback]);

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

  function buildFeedback(error: Error): StoredFeedback {
    const message = isApiError(error) ? error.message : ATTENDANCE_MARK_ERROR_MESSAGE;
    const isConflict = isApiError(error) && error.status === CONFLICT_STATUS;
    return {
      tone: isConflict ? 'info' : 'danger',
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

  const isCurrent = feedback !== null && feedback.forToday === today;
  const visibleFeedback: AttendanceFeedback | null = isCurrent
    ? { tone: feedback.tone, message: feedback.message }
    : null;

  return {
    mark,
    isMarking: mutation.isPending,
    feedback: visibleFeedback,
  };
}
