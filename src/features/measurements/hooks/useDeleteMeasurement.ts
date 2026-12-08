import { isApiError } from '@/core/api';

import { deleteMeasurement } from '../api';
import { MEASUREMENT_DELETE_ERROR_MESSAGE } from '../messages';
import { useMeasurementMutation } from './useMeasurementMutation';

const DELETE_MUTATION_KEY = ['measurements', 'delete'];

export function useDeleteMeasurement() {
  const { mutation, submit } = useMeasurementMutation(DELETE_MUTATION_KEY, deleteMeasurement);

  function getErrorMessage(): string | null {
    if (mutation.error === null) {
      return null;
    }
    return isApiError(mutation.error) ? mutation.error.message : MEASUREMENT_DELETE_ERROR_MESSAGE;
  }

  return {
    remove: submit,
    isDeleting: mutation.isPending,
    errorMessage: getErrorMessage(),
    reset: mutation.reset,
  };
}
