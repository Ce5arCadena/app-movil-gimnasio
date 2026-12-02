import { TextField, type TextFieldProps } from '@/shared/ui';

import { EMAIL_LABEL } from '../messages';

type EmailFieldProps = Pick<
  TextFieldProps,
  'value' | 'onChangeText' | 'error' | 'returnKeyType' | 'submitBehavior' | 'onSubmitEditing'
>;

export function EmailField(props: EmailFieldProps) {
  return (
    <TextField
      {...props}
      label={EMAIL_LABEL}
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="email"
      textContentType="username"
    />
  );
}
