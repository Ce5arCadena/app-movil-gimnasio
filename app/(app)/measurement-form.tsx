import { useLocalSearchParams, useRouter } from 'expo-router';

import { MeasureFormScreen } from '@/features/measurements';

// `id` solo viene al editar una toma; sin él se registra una nueva.
export default function MeasurementFormRoute() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  // Vuelve a Medidas sin apilarla otra vez; con `notice`, esa pantalla muestra el resultado.
  return (
    <MeasureFormScreen
      id={id}
      onClose={(notice) => router.dismissTo({ pathname: '/measurements', params: { notice } })}
    />
  );
}
