import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { MutateOptions, MutationKey } from '@tanstack/react-query';

import { isNotFoundError } from '../measurement-errors';
import { MEASUREMENTS_KEY } from './useMeasurements';

// Se vuelve a pedir el listado en vez de guardar la respuesta: así una respuesta tardía no reescribe la
// caché tras cerrar sesión. Un 404 es una toma que ya no existe o que no es del socio (por ejemplo, la
// registró el gimnasio): no se arregla reintentando, se refresca la lista. Devolver la promesa mantiene
// la mutación en curso hasta que llega el listado nuevo.
export function useMeasurementMutation<TInput, TData>(
  mutationKey: MutationKey,
  mutationFn: (input: TInput) => Promise<TData>,
) {
  const queryClient = useQueryClient();

  function refreshMeasurements() {
    return queryClient.invalidateQueries({ queryKey: MEASUREMENTS_KEY });
  }

  const mutation = useMutation({
    mutationKey,
    mutationFn,
    onSuccess: refreshMeasurements,
    onError: async (error) => {
      if (isNotFoundError(error)) {
        await refreshMeasurements();
      }
    },
    // La caché de mutaciones guarda lo enviado (datos de salud del socio) y por defecto lo retiene
    // 5 minutos tras salir de la pantalla.
    gcTime: 0,
  });

  // isMutating cambia al instante; isPending solo al redibujar, y dos toques seguidos enviarían dos veces
  // (en crear, una toma duplicada; en eliminar, un 404 falso en el segundo envío).
  function submit(input: TInput, options?: MutateOptions<TData, Error, TInput>) {
    if (queryClient.isMutating({ mutationKey }) > 0) {
      return;
    }
    mutation.mutate(input, options);
  }

  return { mutation, submit };
}
