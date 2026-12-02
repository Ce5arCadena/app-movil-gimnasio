import { useSession } from '@/core/session';

import { login } from '../api';
import { findMissingFields, toLoginErrors } from '../login-errors';
import type { LoginCredentials } from '../types';
import { useFormMutation } from './useFormMutation';

const LOGIN_MUTATION_KEY = ['auth', 'login'];

export function useLogin() {
  const { state, startSession } = useSession();
  const { mutation, submit, submissionId, isSubmitting } = useFormMutation({
    mutationKey: LOGIN_MUTATION_KEY,
    findErrors: findMissingFields,
    // Devuelve solo el resultado de la sesión, así el token no queda en la caché.
    mutationFn: async (credentials: LoginCredentials) => startSession(await login(credentials)),
    gcTime: 0,
  });

  const serverErrors = toLoginErrors(mutation.error, mutation.data);
  const notice = state.status === 'signed-out' ? state.notice : undefined;

  return {
    submit,
    serverErrors,
    submissionId,
    notice,
    isSubmitting,
  };
}
