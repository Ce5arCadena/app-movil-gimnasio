import { toFormErrors } from '@/core/api';

import { changePassword } from '../api';
import { PASSWORD_CHANGED_MESSAGE } from '../messages';
import { validatePasswordChange } from '../password-change-errors';
import type { PasswordChangeErrors } from '../types';
import { useFormMutation } from './useFormMutation';

const CHANGE_PASSWORD_MUTATION_KEY = ['auth', 'change-password'];

function toServerErrors(failure: Error | null): PasswordChangeErrors {
  if (failure === null) {
    return {};
  }
  return toFormErrors(failure, ['current_password', 'password', 'password_confirmation']);
}

export function useChangePassword(onChanged?: () => void) {
  const { mutation, submit, submissionId, isSubmitting } = useFormMutation({
    mutationKey: CHANGE_PASSWORD_MUTATION_KEY,
    findErrors: validatePasswordChange,
    mutationFn: changePassword,
    onSuccess: () => onChanged?.(),
    gcTime: 0,
  });

  return {
    submit,
    serverErrors: toServerErrors(mutation.error),
    submissionId,
    isSuccess: mutation.isSuccess,
    successMessage: mutation.data || PASSWORD_CHANGED_MESSAGE,
    isSubmitting,
  };
}
