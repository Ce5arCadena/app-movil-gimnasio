import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { isApiError, toFormErrors, type FormErrors } from '@/core/api';
import { useSession } from '@/core/session';
import { CURRENT_PASSWORD_REQUIRED_MESSAGE } from '@/features/auth';

import { releaseAccess } from '../api';

const RELEASE_ACCESS_MUTATION_KEY = ['profile', 'release-access'];
const ALREADY_RELEASED_STATUS = 409;

function isAlreadyReleased(error: unknown): boolean {
  return isApiError(error) && error.status === ALREADY_RELEASED_STATUS;
}

function toReleaseErrors(failure: Error | null): FormErrors<'password'> {
  if (failure === null) {
    return {};
  }
  return toFormErrors(failure, ['password']);
}

// La contraseña vive solo en el estado de este hook: desaparece al salir de la pantalla.
// El 403 "Tu acceso no está habilitado." no se trata aquí: el cliente HTTP ya cierra la sesión.
export function useReleaseAccess() {
  const { endSession } = useSession();
  const queryClient = useQueryClient();
  const [password, setPassword] = useState('');
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);
  const mutation = useMutation({
    mutationKey: RELEASE_ACCESS_MUTATION_KEY,
    mutationFn: async (password: string) => {
      try {
        await releaseAccess(password);
      } catch (error) {
        if (!isAlreadyReleased(error)) {
          throw error;
        }
        await endSession('already-released');
        return;
      }
      await endSession('released');
    },
    // La caché de mutaciones guarda lo enviado (la contraseña): no se retiene.
    gcTime: 0,
  });

  function changePassword(value: string) {
    setPassword(value);
    // El error del servidor habla de lo que se envió. El campo se bloquea durante el envío, así que
    // aquí nunca se descarta una petición en curso.
    if (mutation.isError) {
      mutation.reset();
    }
  }

  function release() {
    setHasTriedSubmit(true);
    // isMutating cambia al instante; isPending solo al redibujar, y dos toques seguidos
    // alcanzarían a enviar dos veces.
    const isSending = queryClient.isMutating({ mutationKey: RELEASE_ACCESS_MUTATION_KEY }) > 0;
    if (password !== '' && !isSending) {
      mutation.mutate(password);
    }
  }

  function getErrors(): FormErrors<'password'> {
    if (hasTriedSubmit && password === '') {
      return { password: CURRENT_PASSWORD_REQUIRED_MESSAGE };
    }
    return toReleaseErrors(mutation.error);
  }

  return {
    password,
    changePassword,
    release,
    errors: getErrors(),
    isReleasing: mutation.isPending,
  };
}
