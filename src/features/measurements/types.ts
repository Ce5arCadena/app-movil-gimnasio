// Medidas numéricas de una toma. Todas son opcionales: llegan en null cuando no se registraron.
export const MEASUREMENT_METRICS = [
  'weight_kg',
  'resting_heart_rate',
  'body_fat_percent',
  'waist_cm',
  'chest_cm',
  'hips_cm',
  'arm_cm',
  'thigh_cm',
] as const;

export type MeasurementMetric = (typeof MEASUREMENT_METRICS)[number];

export type Measurement = Record<MeasurementMetric, number | null> & {
  id: number;
  // AAAA-MM-DD
  measured_at: string;
  notes: string | null;
  // 'admin': la registró el gimnasio; el socio no puede editarla ni eliminarla.
  source: 'member' | 'admin';
  can_edit: boolean;
};

// Al crear, lo que no se registra simplemente no se envía.
export type CreateMeasurementBody = {
  measured_at: string;
  notes?: string;
} & Partial<Record<MeasurementMetric, number>>;

// Al editar solo cambian los campos enviados, y null borra una medida o la nota.
export type UpdateMeasurementBody = {
  measured_at?: string;
  notes?: string | null;
} & Partial<Record<MeasurementMetric, number | null>>;

export type UpdateMeasurementInput = {
  id: number;
  body: UpdateMeasurementBody;
};

// Texto tal como se escribe en el formulario; el vacío significa "sin medida".
export type MeasurementFormValues = Record<MeasurementMetric, string> & {
  measured_at: string;
  notes: string;
};

// Resultado del formulario que la pantalla de Medidas avisa al volver.
export const MEASUREMENT_NOTICES = ['created', 'updated', 'deleted', 'missing'] as const;

export type MeasurementNotice = (typeof MEASUREMENT_NOTICES)[number];

export type MeasurementRange = '3m' | '6m' | '12m' | 'all';

// Fechas AAAA-MM-DD que se piden a la API.
export type DateWindow = {
  from: string;
  to: string;
};

export type ChartMeasure = 'weight' | 'pulse' | 'fat';

export type ChartPoint = {
  value: number;
  // Fecha legible de la toma, para el eje de la gráfica.
  label: string;
  // AAAA-MM-DD
  date: string;
};
