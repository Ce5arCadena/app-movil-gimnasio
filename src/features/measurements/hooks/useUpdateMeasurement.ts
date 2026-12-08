import { updateMeasurement } from '../api';
import { toMeasurementErrors } from '../measurement-errors';
import type { UpdateMeasurementInput } from '../types';
import { useMeasurementMutation } from './useMeasurementMutation';

const UPDATE_MUTATION_KEY = ['measurements', 'update'];

function sendUpdate({ id, body }: UpdateMeasurementInput) {
  return updateMeasurement(id, body);
}

export function useUpdateMeasurement() {
  const { mutation, submit } = useMeasurementMutation(UPDATE_MUTATION_KEY, sendUpdate);

  return {
    update: submit,
    isSaving: mutation.isPending,
    serverErrors: toMeasurementErrors(mutation.error),
    reset: mutation.reset,
  };
}
