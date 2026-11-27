import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { useSession } from '@/core/session';

import { login } from '../api';
import { findMissingFields, toLoginErrors } from '../login-errors';
import type { LoginCredentials, LoginErrors } from '../types';

const LOGIN_MUTATION_KEY = ['auth', 'login'];

function hasErrors(errors: LoginErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function useLogin() {
  const { state, startSession } = useSession();
  const queryClient = useQueryClient();
  const [missingFields, setMissingFields] = useState<LoginErrors>({});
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
    const missing = findMissingFields(credentials);
    setMissingFields(missing);
    if (hasErrors(missing)) {
      // Descarta los errores del envío anterior.
      mutation.reset();
      return;
    }
    mutation.mutate(credentials);
  }

  const errors = hasErrors(missingFields)
    ? missingFields
    : toLoginErrors(mutation.error, mutation.data);
  const notice = state.status === 'signed-out' ? state.notice : undefined;

  return { submit, errors, notice, isSubmitting: mutation.isPending };
}
