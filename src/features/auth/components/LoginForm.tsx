import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { Button, ErrorMessage, TextField } from '@/shared/ui';

import { EMAIL_LABEL, PASSWORD_LABEL, SIGN_IN_LABEL } from '../messages';
import type { LoginCredentials, LoginErrors } from '../types';

type LoginFormProps = {
  errors: LoginErrors;
  isSubmitting: boolean;
  onSubmit: (credentials: LoginCredentials) => void;
};

export function LoginForm({ errors, isSubmitting, onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordInput = useRef<TextInputInstance>(null);

  function submit() {
    onSubmit({ email, password });
  }

  return (
    <>
      <TextField
        label={EMAIL_LABEL}
        value={email}
        onChangeText={setEmail}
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
      <TextField
        ref={passwordInput}
        label={PASSWORD_LABEL}
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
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
