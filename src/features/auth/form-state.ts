import type { FormErrors } from '@/core/api';

export type FormState<TField extends string> = {
  values: Record<TField, string>;
  hasTriedSubmit: boolean;
  // Campos modificados mientras se mostraba, o se esperaba, la respuesta de un envío concreto.
  edits: { submissionId: number; fields: ReadonlySet<TField> };
};

export function createFormState<TField extends string>(
  values: Record<TField, string>,
): FormState<TField> {
  return { values, hasTriedSubmit: false, edits: { submissionId: 0, fields: new Set() } };
}

// Lo editado vale solo para su envío: con otro envío deja de contar sin que haya que borrarlo,
// en el mismo dibujo en que cambian los errores del servidor.
function getEditedFields<TField extends string>(
  form: FormState<TField>,
  submissionId: number,
): ReadonlySet<TField> {
  return form.edits.submissionId === submissionId ? form.edits.fields : new Set();
}

export function changeField<TField extends string>(
  form: FormState<TField>,
  field: TField,
  value: string,
  submissionId: number,
): FormState<TField> {
  const fields = new Set(getEditedFields(form, submissionId)).add(field);
  return {
    ...form,
    values: { ...form.values, [field]: value },
    edits: { submissionId, fields },
  };
}

export function markSubmitted<TField extends string>(form: FormState<TField>): FormState<TField> {
  // El mismo objeto evita que el formulario se redibuje por su cuenta al reenviar.
  return form.hasTriedSubmit ? form : { ...form, hasTriedSubmit: true };
}

// Un error del servidor habla de lo que se envió: deja de valer cuando se modifica su campo,
// y el general, cuando se modifica cualquiera.
export function dropOutdatedErrors<TField extends string>(
  form: FormState<TField>,
  serverErrors: FormErrors<TField>,
  submissionId: number,
): FormErrors<TField> {
  const editedFields = getEditedFields(form, submissionId);
  if (editedFields.size === 0) {
    return serverErrors;
  }
  const currentErrors: FormErrors<TField> = { ...serverErrors };
  delete currentErrors.general;
  for (const field of editedFields) {
    delete currentErrors[field];
  }
  return currentErrors;
}
