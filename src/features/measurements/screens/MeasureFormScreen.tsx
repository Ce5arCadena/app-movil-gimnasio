import type { ReactNode } from 'react';

import { isApiError } from '@/core/api';
import { Button, EmptyState, ErrorState, ScreenHeader, ScrollScreen } from '@/shared/ui';

import { MeasureForm } from '../components/MeasureForm';
import { MeasureFormSkeleton } from '../components/MeasureFormSkeleton';
import { useMeasurementToEdit } from '../hooks/useMeasurementToEdit';
import {
  BACK_TO_MEASUREMENTS_LABEL,
  FORM_BACK_LABEL,
  FORM_EDIT_TITLE,
  FORM_LOAD_ERROR_MESSAGE,
  FORM_LOAD_ERROR_TITLE,
  TAKE_NOT_FOUND_MESSAGE,
  TAKE_READ_ONLY_MESSAGE,
} from '../messages';
import type { MeasurementNotice } from '../types';

type CloseForm = (notice?: MeasurementNotice) => void;

type EditStateScreenProps = {
  onClose: CloseForm;
  children: ReactNode;
};

// Pantalla de edición que aún no tiene formulario (cargando, error o toma no disponible).
function EditStateScreen({ onClose, children }: EditStateScreenProps) {
  return (
    <ScrollScreen>
      <ScreenHeader title={FORM_EDIT_TITLE} backLabel={FORM_BACK_LABEL} onBack={() => onClose()} />
      {children}
    </ScrollScreen>
  );
}

type EditMeasureProps = {
  id: number;
  onClose: CloseForm;
};

function EditMeasure({ id, onClose }: EditMeasureProps) {
  const { measurement, isLoaded, isPending, error, refetch } = useMeasurementToEdit(id);

  function renderUnavailable(message: string) {
    return (
      <EditStateScreen onClose={onClose}>
        <EmptyState message={message} layout="inline">
          <Button
            label={BACK_TO_MEASUREMENTS_LABEL}
            variant="secondary"
            size="sm"
            fullWidth={false}
            onPress={() => onClose()}
          />
        </EmptyState>
      </EditStateScreen>
    );
  }

  if (measurement !== undefined) {
    if (!measurement.can_edit) {
      return renderUnavailable(TAKE_READ_ONLY_MESSAGE);
    }
    return <MeasureForm measurement={measurement} onClose={onClose} />;
  }
  if (isPending) {
    return (
      <EditStateScreen onClose={onClose}>
        <MeasureFormSkeleton />
      </EditStateScreen>
    );
  }
  if (!isLoaded) {
    return (
      <EditStateScreen onClose={onClose}>
        <ErrorState
          title={FORM_LOAD_ERROR_TITLE}
          message={isApiError(error) ? error.message : FORM_LOAD_ERROR_MESSAGE}
          onRetry={refetch}
          layout="inline"
        />
      </EditStateScreen>
    );
  }
  return renderUnavailable(TAKE_NOT_FOUND_MESSAGE);
}

export type MeasureFormScreenProps = {
  // Parámetro de ruta: sin él se registra una toma nueva; con él se edita esa toma.
  id?: string;
  onClose: CloseForm;
};

export function MeasureFormScreen({ id, onClose }: MeasureFormScreenProps) {
  if (id === undefined) {
    return <MeasureForm onClose={onClose} />;
  }
  // Un id que no es número no encuentra ninguna toma y cae en "ya no existe".
  return <EditMeasure id={Number(id)} onClose={onClose} />;
}
