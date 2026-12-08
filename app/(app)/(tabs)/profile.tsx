import { useRouter } from 'expo-router';

import { ProfileScreen } from '@/features/profile';

export default function ProfileRoute() {
  const router = useRouter();

  // navigate, a diferencia de push, no apila otra copia con dos toques seguidos.
  return (
    <ProfileScreen
      onChangePassword={() => router.navigate('/update-password')}
      onReleaseAccess={() => router.navigate('/release-access')}
    />
  );
}
