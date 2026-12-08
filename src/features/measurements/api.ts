import { api, type ApiSuccess } from '@/core/api';

import type {
  CreateMeasurementBody,
  DateWindow,
  Measurement,
  UpdateMeasurementBody,
} from './types';

// De la más antigua a la más reciente.
export async function getMeasurements(window: DateWindow): Promise<Measurement[]> {
  const response = await api.request<ApiSuccess<Measurement[]>>('GET', '/me/measurements', {
    query: { from: window.from, to: window.to },
  });
  return response.data;
}

export async function createMeasurement(body: CreateMeasurementBody): Promise<Measurement> {
  const response = await api.request<ApiSuccess<Measurement>>('POST', '/me/measurements', {
    body,
  });
  return response.data;
}

export async function updateMeasurement(
  id: number,
  body: UpdateMeasurementBody,
): Promise<Measurement> {
  const response = await api.request<ApiSuccess<Measurement>>('PATCH', `/me/measurements/${id}`, {
    body,
  });
  return response.data;
}

export async function deleteMeasurement(id: number): Promise<void> {
  await api.request('DELETE', `/me/measurements/${id}`);
}
