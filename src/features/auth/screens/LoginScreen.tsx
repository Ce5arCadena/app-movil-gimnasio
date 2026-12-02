import { useRouter } from 'expo-router';

import { Button, Card, ScrollScreen, Text } from '@/shared/ui';

import { LoginForm } from '../components/LoginForm';
import { useLogin } from '../hooks/useLogin';
import { FORGOT_PASSWORD_LINK_LABEL, SIGN_IN_LABEL } from '../messages';

export function LoginScreen() {
  const router = useRouter();
  const { submit, serverErrors, submissionId, notice, isSubmitting } = useLogin();

  return (
    <ScrollScreen>
      <Text variant="title">{SIGN_IN_LABEL}</Text>
      {notice ? (
        <Card>
          <Text>{notice}</Text>
        </Card>
      ) : null}
      <LoginForm
        serverErrors={serverErrors}
        submissionId={submissionId}
        isSubmitting={isSubmitting}
        onSubmit={submit}
      />
      <Button
        label={FORGOT_PASSWORD_LINK_LABEL}
        onPress={() => router.push('/forgot-password')}
        variant="secondary"
      />
    </ScrollScreen>
  );
}
