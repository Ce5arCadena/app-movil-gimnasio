import { Banner, Button } from '@/shared/ui';

import { useFormFields } from '../hooks/useFormFields';
import { SEND_LINK_LABEL, SENDING_LABEL } from '../messages';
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
      {errors.general ? <Banner tone="danger" message={errors.general} /> : null}
      <EmailField
        value={form.values.email}
        onChangeText={(value) => setValue('email', value)}
        error={errors.email}
        returnKeyType="send"
        onSubmitEditing={submit}
      />
      <Button
        label={SEND_LINK_LABEL}
        loadingLabel={SENDING_LABEL}
        onPress={submit}
        isLoading={isSubmitting}
      />
    </>
  );
}
