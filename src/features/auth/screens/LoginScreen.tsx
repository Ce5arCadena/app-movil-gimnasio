import { Card, ScrollScreen, Text } from '@/shared/ui';

import { LoginForm } from '../components/LoginForm';
import { useLogin } from '../hooks/useLogin';
import { SIGN_IN_LABEL } from '../messages';

export function LoginScreen() {
  const { submit, errors, notice, isSubmitting } = useLogin();

  return (
    <ScrollScreen>
      <Text variant="title">{SIGN_IN_LABEL}</Text>
      {notice ? (
        <Card>
          <Text>{notice}</Text>
        </Card>
      ) : null}
      <LoginForm errors={errors} isSubmitting={isSubmitting} onSubmit={submit} />
    </ScrollScreen>
  );
}
