import { useState } from 'react';
import Animated from 'react-native-reanimated';

import { isApiError } from '@/core/api';
import { useMotion } from '@/shared/theme';
import { Banner, ErrorState, RETRY_LABEL, ScrollScreen } from '@/shared/ui';

import { ProfileDetails } from '../components/ProfileDetails';
import { ProfileIdentity } from '../components/ProfileIdentity';
import { ProfileSkeleton } from '../components/ProfileSkeleton';
import { ReleaseAccessSection } from '../components/ReleaseAccessSection';
import { SessionActions } from '../components/SessionActions';
import { SignOutSheet } from '../components/SignOutSheet';
import { useProfile } from '../hooks/useProfile';
import {
  PROFILE_LOAD_ERROR_MESSAGE,
  PROFILE_LOAD_ERROR_TITLE,
  PROFILE_STALE_MESSAGE,
} from '../messages';

export type ProfileScreenProps = {
  onChangePassword: () => void;
  onReleaseAccess: () => void;
};

export function ProfileScreen({ onChangePassword, onReleaseAccess }: ProfileScreenProps) {
  const { data, error, isPending, isRefetchError, refetch } = useProfile();
  const [isConfirmingSignOut, setIsConfirmingSignOut] = useState(false);
  const motion = useMotion();

  function renderProfile() {
    if (isPending) {
      return <ProfileSkeleton />;
    }
    // Ya no está cargando y no hay dato: falló.
    if (data === undefined) {
      return (
        <ErrorState
          title={PROFILE_LOAD_ERROR_TITLE}
          message={isApiError(error) ? error.message : PROFILE_LOAD_ERROR_MESSAGE}
          onRetry={refetch}
          layout="inline"
        />
      );
    }
    return (
      <>
        <Animated.View entering={motion.enter(0)}>
          <ProfileIdentity name={data.name} email={data.email} />
        </Animated.View>
        <Animated.View entering={motion.enter(1)}>
          <ProfileDetails profile={data} />
        </Animated.View>
      </>
    );
  }

  return (
    <>
      <ScrollScreen bottom="tabs">
        {/* Falló al refrescar: se conserva el último dato conocido, pero se avisa que puede estar viejo. */}
        {isRefetchError && data !== undefined ? (
          <Banner
            tone="warning"
            message={PROFILE_STALE_MESSAGE}
            actionLabel={RETRY_LABEL}
            onAction={() => refetch()}
          />
        ) : null}
        {renderProfile()}
        {/* Fuera de los estados de carga y error: cerrar sesión debe estar siempre a mano. */}
        <Animated.View entering={motion.enter(2)}>
          <SessionActions
            onChangePassword={onChangePassword}
            onSignOut={() => setIsConfirmingSignOut(true)}
          />
        </Animated.View>
        {data !== undefined ? (
          <Animated.View entering={motion.enter(3)}>
            <ReleaseAccessSection gymName={data.gym.name} onRelease={onReleaseAccess} />
          </Animated.View>
        ) : null}
      </ScrollScreen>
      <SignOutSheet visible={isConfirmingSignOut} onClose={() => setIsConfirmingSignOut(false)} />
    </>
  );
}
