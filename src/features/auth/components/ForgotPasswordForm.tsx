import { Button, ErrorMessage } from '@/shared/ui';

import { useFormFields } from '../hooks/useFormFields';
import { SEND_LINK_LABEL } from '../messages';
import { getVisiblePasswordRecoveryErrors } from '../password-recovery-errors';
import type { PasswordRecovery, PasswordRecoveryErrors } from '../types';
import { EmailField } from './EmailField';

const EMPTY_RECOVERY: PasswordRecovery = { email: '' };

type ForgotPasswordFormProps = {
  serverErrors: PasswordRecoveryErrors;
  // Identifica el envío del que hablan serverErrors.
  submissionId: number;
  isSubmitting: boolean;
  onSubmit: (recovery: PasswordRecovery) => void;
};

export function ForgotPasswordForm({
  serverErrors,
  submissionId,
  isSubmitting,
  onSubmit,
}: ForgotPasswordFormProps) {
  const { form, setValue, submit } = useFormFields<keyof PasswordRecovery>({
    initialValues: EMPTY_RECOVERY,
    submissionId,
    onSubmit,
  });
  const errors = getVisiblePasswordRecoveryErrors(form, serverErrors, submissionId);

  return (
    <>
      <EmailField
        value={form.values.email}
        onChangeText={(value) => setValue('email', value)}
        error={errors.email}
        returnKeyType="send"
        onSubmitEditing={submit}
      />
      {errors.general ? <ErrorMessage message={errors.general} /> : null}
      <Button label={SEND_LINK_LABEL} onPress={submit} isLoading={isSubmitting} />
    </>
  );
}
