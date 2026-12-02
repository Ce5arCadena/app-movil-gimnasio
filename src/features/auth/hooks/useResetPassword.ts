import { resetPassword } from '../api';
import { PASSWORD_CHANGED_MESSAGE } from '../messages';
import { validateNewPassword } from '../new-password-errors';
import { findLinkProblem, toPasswordResetErrors } from '../password-reset-errors';
import type { NewPassword, ResetLink } from '../types';
import { useFormMutation } from './useFormMutation';

const RESET_PASSWORD_MUTATION_KEY = ['auth', 'reset-password'];

export function useResetPassword(link: ResetLink) {
  const { mutation, submit, submissionId, isSubmitting } = useFormMutation({
    mutationKey: RESET_PASSWORD_MUTATION_KEY,
    findErrors: validateNewPassword,
    mutationFn: (newPassword: NewPassword) => resetPassword({ ...link, ...newPassword }),
    gcTime: 0,
  });

  return {
    submit,
    serverErrors: toPasswordResetErrors(mutation.error),
    linkProblem: findLinkProblem(mutation.error),
    submissionId,
    isSuccess: mutation.isSuccess,
    successMessage: mutation.data || PASSWORD_CHANGED_MESSAGE,
    isSubmitting,
  };
}
