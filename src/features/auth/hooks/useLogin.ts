import { useMutation, useQueryClient } from '@tanstack/react-query';

import { hasFormErrors } from '@/core/api';
import { useSession } from '@/core/session';

import { login } from '../api';
import { findMissingFields, toLoginErrors } from '../login-errors';
import type { LoginCredentials } from '../types';

const LOGIN_MUTATION_KEY = ['auth', 'login'];

export function useLogin() {
  const { state, startSession } = useSession();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: LOGIN_MUTATION_KEY,
    // Devuelve solo el resultado de la sesión, así el token no queda en la caché.
    mutationFn: async (credentials: LoginCredentials) => startSession(await login(credentials)),
    // La caché guarda lo enviado, contraseña incluida: se descarta al salir de la pantalla
    // en vez de retenerlo los 5 minutos por defecto.
    gcTime: 0,
  });

  function submit(credentials: LoginCredentials) {
    // isMutating cambia al instante; isPending solo al redibujar, y dos toques seguidos
    // (o la tecla de envío y el botón) alcanzarían a enviar dos veces.
    if (queryClient.isMutating({ mutationKey: LOGIN_MUTATION_KEY }) > 0) {
      return;
    }
    if (hasFormErrors(findMissingFields(credentials))) {
      // El formulario ya muestra qué falta; se descartan los errores del envío anterior.
      mutation.reset();
      return;
    }
    mutation.mutate(credentials);
  }

  const serverErrors = toLoginErrors(mutation.error, mutation.data);
  const notice = state.status === 'signed-out' ? state.notice : undefined;

  return {
    submit,
    serverErrors,
    // Cambia a la vez que los errores: al enviar, y vuelve a 0 con reset().
    submissionId: mutation.submittedAt,
    notice,
    isSubmitting: mutation.isPending,
  };
}
