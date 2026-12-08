import { MEASUREMENT_NOTICES, type MeasurementNotice } from './types';

export type NoticeLook = {
  message: string;
  tone: 'success' | 'info';
};

const NOTICE_LOOKS: Record<MeasurementNotice, NoticeLook> = {
  created: { message: 'Medida guardada', tone: 'success' },
  updated: { message: 'Medida actualizada', tone: 'success' },
  deleted: { message: 'Toma eliminada', tone: 'success' },
  missing: { message: 'Esta toma ya no existe', tone: 'info' },
};

/** El aviso de un parámetro de ruta; un valor desconocido o ausente no muestra nada. */
export function findNoticeLook(notice: string | undefined): NoticeLook | null {
  const known = MEASUREMENT_NOTICES.find((candidate) => candidate === notice);
  return known === undefined ? null : NOTICE_LOOKS[known];
}
