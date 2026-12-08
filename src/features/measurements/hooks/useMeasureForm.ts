import { useState } from 'react';

import {
  createEmptyForm,
  hasAnyMetric,
  hasFormChanges,
  toFormValues,
} from '../measurement-form-values';
import { buildCreateBody, buildUpdateBody } from '../measurement-input';
import { getDeviceToday } from '../measurement-range';
import {
  dropEditedErrors,
  isNotFoundError,
  toMeasurementErrors,
  type MeasurementErrors,
  type MeasurementErrorField,
} from '../measurement-errors';
import { NO_METRICS_MESSAGE } from '../messages';
import {
  MEASUREMENT_METRICS,
  type Measurement,
  type MeasurementFormValues,
  type MeasurementNotice,
} from '../types';
import { useCreateMeasurement } from './useCreateMeasurement';
import { useDeleteMeasurement } from './useDeleteMeasurement';
import { useUpdateMeasurement } from './useUpdateMeasurement';

type FormField = keyof MeasurementFormValues;
type FinishForm = (notice: MeasurementNotice) => void;

function isMetricField(field: FormField): boolean {
  return MEASUREMENT_METRICS.some((metric) => metric === field);
}

// Sin `measurement` el formulario crea una toma; con ella, la edita.
// `onFailed` avisa a la pantalla de un envío fallido, con sus errores, para que los lleve a la vista.
export function useMeasureForm(
  measurement: Measurement | undefined,
  onFailed: (errors: MeasurementErrors) => void,
) {
  const [initialValues] = useState(() =>
    measurement ? toFormValues(measurement) : createEmptyForm(getDeviceToday()),
  );
  const [values, setValues] = useState(initialValues);
  const [editedFields, setEditedFields] = useState<ReadonlySet<MeasurementErrorField>>(new Set());
  const [hasTriedWithoutMetrics, setHasTriedWithoutMetrics] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const { create, isSaving: isCreating, serverErrors: createErrors } = useCreateMeasurement();
  const { update, isSaving: isUpdating, serverErrors: updateErrors } = useUpdateMeasurement();
  const {
    remove,
    isDeleting,
    errorMessage: deleteError,
    reset: resetDelete,
  } = useDeleteMeasurement();

  const errors = dropEditedErrors(measurement ? updateErrors : createErrors, editedFields);
  const clientError = hasTriedWithoutMetrics && !hasAnyMetric(values) ? NO_METRICS_MESSAGE : null;

  // Al escribir una medida deja de valer el aviso de "falta alguna medida".
  function changeField(field: FormField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setEditedFields((current) => {
      const next = new Set(current).add(field);
      return isMetricField(field) ? next.add('measurements') : next;
    });
  }

  // Una toma que ya no existe se da por terminada: la mutación ya refrescó la lista.
  function finishIfMissing(finish: FinishForm) {
    return (failure: Error) => {
      if (isNotFoundError(failure)) {
        finish('missing');
        return;
      }
      onFailed(toMeasurementErrors(failure));
    };
  }

  function save(finish: FinishForm) {
    if (!hasAnyMetric(values)) {
      setHasTriedWithoutMetrics(true);
      onFailed({ measurements: NO_METRICS_MESSAGE });
      return;
    }
    setEditedFields(new Set());
    resetDelete();
    if (measurement === undefined) {
      create(buildCreateBody(values), {
        onSuccess: () => finish('created'),
        onError: finishIfMissing(finish),
      });
      return;
    }
    update(
      { id: measurement.id, body: buildUpdateBody(values) },
      { onSuccess: () => finish('updated'), onError: finishIfMissing(finish) },
    );
  }

  function deleteTake(finish: FinishForm) {
    if (measurement === undefined) {
      return;
    }
    remove(measurement.id, {
      onSuccess: () => finish('deleted'),
      onError: (failure) => {
        // El fallo se muestra en el formulario, no detrás de la hoja.
        setIsConfirmingDelete(false);
        finishIfMissing(finish)(failure);
      },
    });
  }

  return {
    values,
    errors,
    // Lo que no pertenece a un campo: falta alguna medida, un fallo general o el de eliminar.
    formError: errors.measurements ?? errors.general ?? clientError ?? deleteError,
    isDirty: hasFormChanges(initialValues, values),
    isSaving: isCreating || isUpdating,
    isDeleting,
    isConfirmingDelete,
    askToDelete: () => setIsConfirmingDelete(true),
    cancelDelete: () => setIsConfirmingDelete(false),
    changeField,
    save,
    deleteTake,
  };
}
