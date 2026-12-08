import { SIGN_OUT_LABEL, useLogout } from '@/features/auth';
import { ConfirmSheet } from '@/shared/ui';

import { SIGN_OUT_EXPLANATION, SIGN_OUT_TITLE } from '../messages';

type SignOutSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function SignOutSheet({ visible, onClose }: SignOutSheetProps) {
  const { signOut, isSigningOut } = useLogout();

  return (
    <ConfirmSheet
      visible={visible}
      icon="logout"
      title={SIGN_OUT_TITLE}
      message={SIGN_OUT_EXPLANATION}
      confirmLabel={SIGN_OUT_LABEL}
      onConfirm={signOut}
      onCancel={onClose}
      isLoading={isSigningOut}
    />
  );
}
