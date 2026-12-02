import { useLocalSearchParams, usePreventRemove } from 'expo-router';

import { Button, Card, ScrollScreen, Text } from '@/shared/ui';

import { ResetLinkProblem } from '../components/ResetLinkProblem';
import { ResetPasswordForm } from '../components/ResetPasswordForm';
import { useResetPassword } from '../hooks/useResetPassword';
import { useResetPasswordExits } from '../hooks/useResetPasswordExits';
import {
  CREATE_PASSWORD_TITLE,
  DAMAGED_LINK_EXPLANATION,
  DAMAGED_LINK_MESSAGE,
  GO_TO_SIGN_IN_LABEL,
} from '../messages';
import { readResetLink } from '../reset-link';
import type { LinkProblem, ResetLink } from '../types';

const DAMAGED_LINK: LinkProblem = {
  message: DAMAGED_LINK_MESSAGE,
  explanation: DAMAGED_LINK_EXPLANATION,
};

export function ResetPasswordScreen() {
  const link = readResetLink(useLocalSearchParams());
  const { leave, goToForgotPassword, isSigningOut } = useResetPasswordExits();

  return (
    <ScrollScreen>
      <Text variant="title">{CREATE_PASSWORD_TITLE}</Text>
      {link ? (
        // Otro enlace puede abrirse sobre esta misma pantalla: con la clave empieza de cero.
        <ResetPasswordAttempt key={link.token} link={link} />
      ) : (
        <ResetLinkProblem
          problem={DAMAGED_LINK}
          onForgotPassword={goToForgotPassword}
          leave={leave}
          isSigningOut={isSigningOut}
        />
      )}
    </ScrollScreen>
  );
}

// Crear la contraseña con un enlace concreto: el formulario y su resultado.
function ResetPasswordAttempt({ link }: { link: ResetLink }) {
  const {
    submit,
    serverErrors,
    linkProblem,
    submissionId,
    isSuccess,
    successMessage,
    isSubmitting,
  } = useResetPassword(link);
  const { leave, goToSignIn, goToForgotPassword, isSigningOut } = useResetPasswordExits();
  // Quien sale a mitad del envío no se entera del resultado.
  usePreventRemove(isSubmitting);

  if (linkProblem) {
    return (
      <ResetLinkProblem
        problem={linkProblem}
        onForgotPassword={goToForgotPassword}
        leave={leave}
        isSigningOut={isSigningOut}
      />
    );
  }
  if (isSuccess) {
    return (
      <>
        <Card>
          <Text>{successMessage}</Text>
        </Card>
        <Button label={GO_TO_SIGN_IN_LABEL} onPress={goToSignIn} isLoading={isSigningOut} />
      </>
    );
  }
  return (
    <>
      <ResetPasswordForm
        serverErrors={serverErrors}
        submissionId={submissionId}
        isSubmitting={isSubmitting}
        onSubmit={submit}
      />
      <Button {...leave} variant="secondary" disabled={isSubmitting} />
    </>
  );
}
