import { EMAIL_LABEL } from '@/features/auth';
import { formatDate, formatDecimal } from '@/shared/lib';
import type { IconName } from '@/shared/ui';

import {
  GYM_LABEL,
  HEIGHT_LABEL,
  INITIAL_WEIGHT_LABEL,
  JOIN_DATE_LABEL,
  NAME_LABEL,
  PHONE_LABEL,
} from './messages';
import type { Profile } from './types';

export type ProfileDetail = {
  icon: IconName;
  label: string;
  // null: sin registrar.
  value: string | null;
  // Recorte por el medio cuando el final del valor también identifica (el dominio del correo).
  ellipsizeMode?: 'middle';
};

function formatWeight(weightKg: number | null): string | null {
  if (weightKg === null) {
    return null;
  }
  return `${formatDecimal(weightKg)} kg`;
}

function formatHeight(heightCm: number | null): string | null {
  if (heightCm === null) {
    return null;
  }
  return `${heightCm} cm`;
}

export function getProfileDetails(profile: Profile): ProfileDetail[] {
  return [
    { icon: 'user', label: NAME_LABEL, value: profile.name },
    { icon: 'mail', label: EMAIL_LABEL, value: profile.email, ellipsizeMode: 'middle' },
    { icon: 'phone', label: PHONE_LABEL, value: profile.phone },
    { icon: 'date', label: JOIN_DATE_LABEL, value: formatDate(profile.join_date) },
    { icon: 'scale', label: INITIAL_WEIGHT_LABEL, value: formatWeight(profile.initial_weight) },
    { icon: 'ruler', label: HEIGHT_LABEL, value: formatHeight(profile.height_cm) },
    { icon: 'gym', label: GYM_LABEL, value: profile.gym.name },
  ];
}
