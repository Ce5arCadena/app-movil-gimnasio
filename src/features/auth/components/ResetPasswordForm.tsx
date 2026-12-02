import { Button, ErrorMessage } from '@/shared/ui';

import { useFormFields } from '../hooks/useFormFields';
import { SAVE_PASSWORD_LABEL } from '../messages';
import { getVisibleNewPasswordErrors } from '../new-password-errors';
import type { NewPassword, NewPasswordErrors } from '../types';
import { NewPasswordFields } from './NewPasswordFields';

const EMPTY_NEW_PASSWORD: NewPassword = { password: '', password_confirmation: '' };

type ResetPasswordFormProps = {
  serverErrors: NewPasswordErrors;
  // Identifica el envío del que hablan serverErrors.
  submissionId: number;
  isSubmitting: boolean;
  onSubmit: (newPassword: NewPassword) => void;
};

export function ResetPasswordForm({
  serverErrors,
  submissionId,
  isSubmitting,
  onSubmit,
}: ResetPasswordFormProps) {
  const { form, setValue, submit } = useFormFields<keyof NewPassword>({
    initialValues: EMPTY_NEW_PASSWORD,
    submissionId,
    onSubmit,
  });
  const errors = getVisibleNewPasswordErrors(form, serverErrors, submissionId);

  return (
    <>
      <NewPasswordFields
        values={form.values}
        errors={errors}
        onChange={setValue}
        onSubmit={submit}
      />
      {errors.general ? <ErrorMessage message={errors.general} /> : null}
      <Button label={SAVE_PASSWORD_LABEL} onPress={submit} isLoading={isSubmitting} />
    </>
  );
}
