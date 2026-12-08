import { useCallback } from 'react';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';

import { MeasurementsScreen } from '@/features/measurements';

export default function MeasurementsRoute() {
  const router = useRouter();
  const { notice } = useLocalSearchParams<{ notice?: string }>();

  // Estable: el aviso reinicia su temporizador si esta función cambia.
  const clearNotice = useCallback(() => {
    router.setParams({ notice: undefined });
  }, [router]);

  // Quitar el aviso al salir evita que su temporizador oculte antes de tiempo el del siguiente.
  function openForm(href: Href) {
    if (notice !== undefined) {
      clearNotice();
    }
    router.push(href);
  }

  return (
    <MeasurementsScreen
      onAdd={() => openForm('/measurement-form')}
      onEdit={(id) => openForm({ pathname: '/measurement-form', params: { id: String(id) } })}
      notice={notice}
      onNoticeShown={clearNotice}
    />
  );
}
