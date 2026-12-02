import { useRef } from 'react';
import type { TextInputInstance } from 'react-native';

import { Button, ErrorMessage, PasswordField } from '@/shared/ui';

import { useFormFields } from '../hooks/useFormFields';
import { CHANGE_PASSWORD_LABEL, CURRENT_PASSWORD_LABEL } from '../messages';
import { getVisiblePasswordChangeErrors } from '../password-change-errors';
import type { PasswordChange, PasswordChangeErrors } from '../types';
import { NewPasswordFields } from './NewPasswordFields';

const EMPTY_PASSWORD_CHANGE: PasswordChange = {
  current_password: '',
  password: '',
  password_confirmation: '',
};

type ChangePasswordFormProps = {
  serverErrors: PasswordChangeErrors;
  // Identifica el envío del que hablan serverErrors.
  submissionId: number;
  isSubmitting: boolean;
  onSubmit: (change: PasswordChange) => void;
};

export function ChangePasswordForm({
  serverErrors,
  submissionId,
  isSubmitting,
  onSubmit,
}: ChangePasswordFormProps) {
  const { form, setValue, submit } = useFormFields<keyof PasswordChange>({
    initialValues: EMPTY_PASSWORD_CHANGE,
    submissionId,
    onSubmit,
  });
  const errors = getVisiblePasswordChangeErrors(form, serverErrors, submissionId);
  const passwordInput = useRef<TextInputInstance>(null);

  return (
    <>
      <PasswordField
        label={CURRENT_PASSWORD_LABEL}
        value={form.values.current_password}
        onChangeText={(value) => setValue('current_password', value)}
        error={errors.current_password}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordInput.current?.focus()}
      />
      <NewPasswordFields
        ref={passwordInput}
        values={form.values}
        errors={errors}
        onChange={setValue}
        onSubmit={submit}
      />
      {errors.general ? <ErrorMessage message={errors.general} /> : null}
      <Button label={CHANGE_PASSWORD_LABEL} onPress={submit} isLoading={isSubmitting} />
    </>
  );
}
