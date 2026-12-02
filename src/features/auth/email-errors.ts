import type { FormErrors } from '@/core/api';

import { EMAIL_REQUIRED_MESSAGE } from './messages';

// Solo exige que haya algo escrito: el formato lo valida el servidor.
export function findMissingEmail({ email }: { email: string }): FormErrors<'email'> {
  if (email.trim() === '') {
    return { email: EMAIL_REQUIRED_MESSAGE };
  }
  return {};
}
