import { useRef } from 'react';
import { View, type TextInputInstance } from 'react-native';

import { Banner, Button, PasswordField } from '@/shared/ui';

import { useFormFields } from '../hooks/useFormFields';
import { getVisibleLoginErrors } from '../login-errors';
import {
  FORGOT_PASSWORD_LINK_LABEL,
  PASSWORD_LABEL,
  PASSWORD_PLACEHOLDER,
  SIGN_IN_LABEL,
  SIGNING_IN_LABEL,
} from '../messages';
import type { LoginCredentials, LoginErrors } from '../types';
import { EmailField } from './EmailField';

const EMPTY_CREDENTIALS: LoginCredentials = { email: '', password: '' };

type LoginFormProps = {
  serverErrors: LoginErrors;
  // Identifica el envío del que hablan serverErrors.
  submissionId: number;
  isSubmitting: boolean;
  onSubmit: (credentials: LoginCredentials) => void;
  onForgotPassword: () => void;
};

export function LoginForm({
  serverErrors,
  submissionId,
  isSubmitting,
  onSubmit,
  onForgotPassword,
}: LoginFormProps) {
  const { form, setValue, submit } = useFormFields<keyof LoginCredentials>({
    initialValues: EMPTY_CREDENTIALS,
    submissionId,
    onSubmit,
  });
  const errors = getVisibleLoginErrors(form, serverErrors, submissionId);
  const passwordInput = useRef<TextInputInstance>(null);

  return (
    <>
      {errors.general ? <Banner tone="danger" message={errors.general} /> : null}
      <EmailField
        value={form.values.email}
        onChangeText={(value) => setValue('email', value)}
        error={errors.email}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordInput.current?.focus()}
      />
      <PasswordField
        ref={passwordInput}
        label={PASSWORD_LABEL}
        placeholder={PASSWORD_PLACEHOLDER}
        value={form.values.password}
        onChangeText={(value) => setValue('password', value)}
        error={errors.password}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={submit}
      />
      <View className="-my-xs self-end">
        <Button
          label={FORGOT_PASSWORD_LINK_LABEL}
          onPress={onForgotPassword}
          variant="ghost"
          size="sm"
          fullWidth={false}
        />
      </View>
      <Button
        label={SIGN_IN_LABEL}
        loadingLabel={SIGNING_IN_LABEL}
        onPress={submit}
        isLoading={isSubmitting}
      />
    </>
  );
}
