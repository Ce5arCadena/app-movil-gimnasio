import { useRef, type Ref } from 'react';
import type { TextInputInstance } from 'react-native';

import { getPasswordRequirements } from '@/shared/lib';
import { PasswordField, PasswordRequirements } from '@/shared/ui';

import {
  CONFIRMATION_LABEL,
  CONFIRMATION_PLACEHOLDER,
  NEW_PASSWORD_LABEL,
  NEW_PASSWORD_PLACEHOLDER,
} from '../messages';
import type { NewPassword, NewPasswordErrors } from '../types';

type NewPasswordFieldsProps = {
  values: NewPassword;
  errors: NewPasswordErrors;
  onChange: (field: keyof NewPassword, value: string) => void;
  // Lo llama la tecla de envío del último campo.
  onSubmit: () => void;
  // Para que un campo anterior del formulario pase el foco al primero de estos.
  ref?: Ref<TextInputInstance>;
};

export function NewPasswordFields({
  values,
  errors,
  onChange,
  onSubmit,
  ref,
}: NewPasswordFieldsProps) {
  const confirmationInput = useRef<TextInputInstance>(null);

  return (
    <>
      <PasswordField
        ref={ref}
        label={NEW_PASSWORD_LABEL}
        placeholder={NEW_PASSWORD_PLACEHOLDER}
        icon="key"
        value={values.password}
        onChangeText={(value) => onChange('password', value)}
        error={errors.password}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => confirmationInput.current?.focus()}
      />
      <PasswordRequirements requirements={getPasswordRequirements(values.password)} />
      <PasswordField
        ref={confirmationInput}
        label={CONFIRMATION_LABEL}
        placeholder={CONFIRMATION_PLACEHOLDER}
        icon="key"
        value={values.password_confirmation}
        onChangeText={(value) => onChange('password_confirmation', value)}
        error={errors.password_confirmation}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={onSubmit}
      />
    </>
  );
}
