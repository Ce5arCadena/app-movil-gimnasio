import { createMeasurement } from '../api';
import { toMeasurementErrors } from '../measurement-errors';
import { useMeasurementMutation } from './useMeasurementMutation';

const CREATE_MUTATION_KEY = ['measurements', 'create'];

export function useCreateMeasurement() {
  const { mutation, submit } = useMeasurementMutation(CREATE_MUTATION_KEY, createMeasurement);

  return {
    create: submit,
    isSaving: mutation.isPending,
    serverErrors: toMeasurementErrors(mutation.error),
    reset: mutation.reset,
  };
}
