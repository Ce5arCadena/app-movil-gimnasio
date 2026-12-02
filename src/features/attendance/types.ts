type TodayBase = {
  // AAAA-MM-DD, el día de la zona horaria del gimnasio.
  date: string;
  has_active_membership: boolean;
};

// Las horas llegan con el desfase del gimnasio (2026-11-20T09:00:00-05:00) y se muestran tal cual.
export type AttendanceToday = TodayBase &
  (
    | { status: 'not_marked' }
    | { status: 'checked_in'; check_in_at: string; check_out_at: null }
    | { status: 'checked_out'; check_in_at: string; check_out_at: string }
  );

export type AttendanceAction = 'check-in' | 'check-out';
