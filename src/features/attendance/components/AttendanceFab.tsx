import { Toast, ShieldFab, type IconName } from '@/shared/ui';

import { getAttendanceAction } from '../attendance-state';
import { useAttendanceToday } from '../hooks/useAttendanceToday';
import { useMarkAttendance } from '../hooks/useMarkAttendance';
import {
  CHECK_IN_LABEL,
  CHECK_IN_WORD,
  CHECK_OUT_LABEL,
  CHECK_OUT_WORD,
  MARKING_LABEL,
} from '../messages';
import type { AttendanceAction, AttendanceToday } from '../types';

type ActionLook = {
  word: string;
  label: string;
  icon: IconName;
};

const ACTION_LOOKS: Record<AttendanceAction, ActionLook> = {
  'check-in': { word: CHECK_IN_WORD, label: CHECK_IN_LABEL, icon: 'enter' },
  'check-out': { word: CHECK_OUT_WORD, label: CHECK_OUT_LABEL, icon: 'exit' },
};

type MarkAttendanceProps = {
  today: AttendanceToday;
};

// Aquí vive el hook de marcar: el aviso (toast) debe seguir visible aunque el botón ya no aplique,
// por ejemplo cuando un 409 trae el estado "ya terminaste".
function MarkAttendance({ today }: MarkAttendanceProps) {
  const { mark, isMarking, feedback } = useMarkAttendance(today);
  const action = getAttendanceAction(today);

  return (
    <>
      {feedback ? <Toast message={feedback.message} tone={feedback.tone} /> : null}
      {action ? (
        <ShieldFab
          word={ACTION_LOOKS[action].word}
          icon={ACTION_LOOKS[action].icon}
          accessibilityLabel={isMarking ? MARKING_LABEL : ACTION_LOOKS[action].label}
          isLoading={isMarking}
          onPress={() => mark(action)}
        />
      ) : null}
    </>
  );
}

// Botón flotante de entrada/salida. No aparece mientras carga ni si la consulta falló; sin acción
// (sin membresía vigente o día terminado) tampoco. Comparte la caché de hoy con AttendanceCard.
export function AttendanceFab() {
  const { data } = useAttendanceToday();

  if (data === undefined) {
    return null;
  }
  return <MarkAttendance today={data} />;
}
