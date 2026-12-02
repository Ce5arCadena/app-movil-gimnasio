import { useMutation, useQueryClient } from '@tanstack/react-query';

import { isApiError } from '@/core/api';

import { markCheckIn, markCheckOut } from '../api';
import { ATTENDANCE_MARK_ERROR_MESSAGE } from '../messages';
import type { AttendanceAction } from '../types';
import { ATTENDANCE_TODAY_KEY } from './useAttendanceToday';

const MARK_MUTATION_KEY = ['attendance', 'mark'];
const CONFLICT_STATUS = 409;

function sendMark(action: AttendanceAction) {
  if (action === 'check-in') {
    return markCheckIn();
  }
  return markCheckOut();
}

export function useMarkAttendance() {
  const queryClient = useQueryClient();

  // Se vuelve a pedir el estado en vez de guardar la respuesta: así una respuesta tardía no
  // reescribe la caché tras cerrar sesión. Devolver la promesa mantiene el botón en carga hasta
  // que llega el estado nuevo.
  function refreshToday() {
    return queryClient.invalidateQueries({ queryKey: ATTENDANCE_TODAY_KEY });
  }

  const mutation = useMutation({
    mutationKey: MARK_MUTATION_KEY,
    mutationFn: sendMark,
    onSuccess: refreshToday,
    // 409: el estado estaba desfasado (otro dispositivo o doble toque). No es un fallo: se refresca.
    onError: async (error) => {
      if (isApiError(error) && error.status === CONFLICT_STATUS) {
        await refreshToday();
      }
    },
  });

  function mark(action: AttendanceAction) {
    // isMutating cambia al instante; isPending solo al redibujar, y dos toques seguidos enviarían dos veces.
    if (queryClient.isMutating({ mutationKey: MARK_MUTATION_KEY }) === 0) {
      mutation.mutate(action);
    }
  }

  const { error } = mutation;
  const isConflict = isApiError(error) && error.status === CONFLICT_STATUS;
  const message = isApiError(error) ? error.message : ATTENDANCE_MARK_ERROR_MESSAGE;
  const hasFailed = error !== null && !isConflict;

  return {
    mark,
    isMarking: mutation.isPending,
    // El aviso de un 409 se muestra como información; cualquier otro fallo, como error.
    notice: isConflict ? message : null,
    errorMessage: hasFailed ? message : null,
  };
}
