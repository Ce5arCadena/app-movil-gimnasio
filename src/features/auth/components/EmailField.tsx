import { TextField, type TextFieldProps } from '@/shared/ui';

import { EMAIL_LABEL, EMAIL_PLACEHOLDER } from '../messages';

type EmailFieldProps = Pick<
  TextFieldProps,
  'value' | 'onChangeText' | 'error' | 'returnKeyType' | 'submitBehavior' | 'onSubmitEditing'
>;

export function EmailField(props: EmailFieldProps) {
  return (
    <TextField
      {...props}
      label={EMAIL_LABEL}
      placeholder={EMAIL_PLACEHOLDER}
      icon="mail"
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="email"
      textContentType="username"
    />
  );
}
