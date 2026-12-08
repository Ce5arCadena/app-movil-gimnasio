import { useRouter } from 'expo-router';

import { ReleaseAccessScreen } from '@/features/profile';

export default function ReleaseAccessRoute() {
  const router = useRouter();

  function goBack() {
    // Si se abrió directamente por su dirección no hay pantalla anterior.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  }

  return <ReleaseAccessScreen onBack={goBack} />;
}
