import type { IconName } from '@/shared/ui';

import { FORGOT_PASSWORD_LINK_LABEL } from '../messages';
import type { LinkProblem } from '../types';
import { ResultScreen, type ResultAction } from './ResultScreen';

const problemIcons: Record<LinkProblem['kind'], IconName> = {
  damaged: 'linkBroken',
  expired: 'linkExpired',
};

type ResetLinkProblemProps = {
  problem: LinkProblem;
  onForgotPassword: () => void;
  leave: ResultAction;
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
    <ResultScreen
      icon={problemIcons[problem.kind]}
      tone="warning"
      title={problem.message}
      message={problem.explanation}
      primary={{
        label: FORGOT_PASSWORD_LINK_LABEL,
        onPress: onForgotPassword,
        isLoading: isSigningOut,
      }}
      secondary={leave}
    />
  );
}
