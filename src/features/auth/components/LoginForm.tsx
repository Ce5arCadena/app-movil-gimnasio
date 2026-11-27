import { useRef } from 'react';
import type { TextInputInstance } from 'react-native';

import { Button, ErrorMessage, PasswordField, TextField } from '@/shared/ui';

import { useFormFields } from '../hooks/useFormFields';
import { getVisibleLoginErrors } from '../login-errors';
import { EMAIL_LABEL, PASSWORD_LABEL, SIGN_IN_LABEL } from '../messages';
import type { LoginCredentials, LoginErrors } from '../types';

const EMPTY_CREDENTIALS: LoginCredentials = { email: '', password: '' };

type LoginFormProps = {
  serverErrors: LoginErrors;
  // Identifica el envío del que hablan serverErrors.
  submissionId: number;
  isSubmitting: boolean;
  onSubmit: (credentials: LoginCredentials) => void;
};

export function LoginForm({ serverErrors, submissionId, isSubmitting, onSubmit }: LoginFormProps) {
  const { form, setValue, submit } = useFormFields<keyof LoginCredentials>({
    initialValues: EMPTY_CREDENTIALS,
    submissionId,
    isSubmitting,
    onSubmit,
  });
  const errors = getVisibleLoginErrors(form, serverErrors, submissionId);
  const passwordInput = useRef<TextInputInstance>(null);

  return (
    <>
      <TextField
        label={EMAIL_LABEL}
        value={form.values.email}
        onChangeText={(value) => setValue('email', value)}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordInput.current?.focus()}
      />
      <PasswordField
        ref={passwordInput}
        label={PASSWORD_LABEL}
        value={form.values.password}
        onChangeText={(value) => setValue('password', value)}
        error={errors.password}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={submit}
      />
      {errors.general ? <ErrorMessage message={errors.general} /> : null}
      <Button label={SIGN_IN_LABEL} onPress={submit} isLoading={isSubmitting} />
    </>
  );
}
