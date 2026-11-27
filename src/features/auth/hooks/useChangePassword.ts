import { useMutation, useQueryClient } from '@tanstack/react-query';

import { hasFormErrors, toFormErrors } from '@/core/api';

import { changePassword } from '../api';
import { validatePasswordChange } from '../password-change-errors';
import type { PasswordChange, PasswordChangeErrors } from '../types';

const CHANGE_PASSWORD_MUTATION_KEY = ['auth', 'change-password'];

function toServerErrors(failure: Error | null): PasswordChangeErrors {
  if (failure === null) {
    return {};
  }
  return toFormErrors(failure, ['current_password', 'password', 'password_confirmation']);
}

export function useChangePassword(onChanged?: () => void) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: CHANGE_PASSWORD_MUTATION_KEY,
    mutationFn: changePassword,
    onSuccess: () => onChanged?.(),
    // La caché guarda lo enviado, contraseñas incluidas: se descarta al salir de la pantalla.
    gcTime: 0,
  });

  function submit(change: PasswordChange) {
    // isMutating cambia al instante; isPending solo al redibujar (ver useLogin).
    if (queryClient.isMutating({ mutationKey: CHANGE_PASSWORD_MUTATION_KEY }) > 0) {
      return;
    }
    if (hasFormErrors(validatePasswordChange(change))) {
      // El formulario ya muestra qué corregir; se descartan los errores del envío anterior.
      mutation.reset();
      return;
    }
    mutation.mutate(change);
  }

  return {
    submit,
    serverErrors: toServerErrors(mutation.error),
    // Cambia a la vez que los errores: al enviar, y vuelve a 0 con reset().
    submissionId: mutation.submittedAt,
    successMessage: mutation.data,
    isSubmitting: mutation.isPending,
  };
}
