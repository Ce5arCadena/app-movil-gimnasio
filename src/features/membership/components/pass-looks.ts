import type { ThemeColorName } from '@/shared/theme';
import type { BadgeTone } from '@/shared/ui';

import type { MembershipStatus } from '../types';

type PassLook = {
  // Clase de fondo de la cabecera.
  background: string;
  // Opacidad del patrón; null si la cabecera no lleva patrón.
  patternOpacity: number | null;
  // Texto principal, texto secundario (sobretítulo y fechas) y cifra de días.
  strong: ThemeColorName;
  soft: ThemeColorName;
  digits: ThemeColorName;
  badgeTone: BadgeTone;
};

// Cómo se ve la cabecera del pase según el estado que calcula el servidor.
export const PASS_LOOKS: Record<MembershipStatus, PassLook> = {
  active: {
    background: 'bg-accent-800',
    patternOpacity: 0.28,
    strong: 'onAccentFixed',
    soft: 'accent-50',
    digits: 'onAccentFixed',
    badgeTone: 'on-pass',
  },
  upcoming: {
    background: 'bg-accent-50',
    patternOpacity: 0.45,
    strong: 'accent-800',
    soft: 'accent-800',
    digits: 'accent-800',
    badgeTone: 'pass-accent',
  },
  expired: {
    background: 'bg-surface-2',
    patternOpacity: null,
    strong: 'ink',
    soft: 'ink-soft',
    digits: 'ink-soft',
    badgeTone: 'danger',
  },
};
