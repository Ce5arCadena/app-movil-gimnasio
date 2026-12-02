import { Button, Card, ErrorMessage, Text, type ButtonProps } from '@/shared/ui';

import { FORGOT_PASSWORD_TITLE } from '../messages';
import type { LinkProblem } from '../types';

type ResetLinkProblemProps = {
  problem: LinkProblem;
  onForgotPassword: () => void;
  leave: Pick<ButtonProps, 'label' | 'onPress'>;
  isSigningOut: boolean;
};

// Un enlace que no sirve: la explicación y las salidas.
export function ResetLinkProblem({
  problem,
  onForgotPassword,
  leave,
  isSigningOut,
}: ResetLinkProblemProps) {
  return (
    <>
      <Card>
        <ErrorMessage message={problem.message} />
        <Text>{problem.explanation}</Text>
      </Card>
      <Button label={FORGOT_PASSWORD_TITLE} onPress={onForgotPassword} isLoading={isSigningOut} />
      <Button {...leave} variant="secondary" disabled={isSigningOut} />
    </>
  );
}
