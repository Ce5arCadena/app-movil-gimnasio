import { requestPasswordReset } from '../api';
import { findMissingEmail } from '../email-errors';
import { RECOVERY_REQUESTED_MESSAGE } from '../messages';
import { toPasswordRecoveryErrors } from '../password-recovery-errors';
import { useFormMutation } from './useFormMutation';

const FORGOT_PASSWORD_MUTATION_KEY = ['auth', 'forgot-password'];

export function useForgotPassword() {
  const { mutation, submit, submissionId, isSubmitting } = useFormMutation({
    mutationKey: FORGOT_PASSWORD_MUTATION_KEY,
    findErrors: findMissingEmail,
    mutationFn: requestPasswordReset,
    gcTime: 0,
  });

  return {
    submit,
    serverErrors: toPasswordRecoveryErrors(mutation.error),
    submissionId,
    isSuccess: mutation.isSuccess,
    successMessage: mutation.data || RECOVERY_REQUESTED_MESSAGE,
    isSubmitting,
    // Vuelve al formulario vacío para pedir el enlace con otro correo.
    reset: mutation.reset,
  };
}
