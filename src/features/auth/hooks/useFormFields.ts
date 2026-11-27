import { useState } from 'react';

import { changeField, createFormState, markSubmitted } from '../form-state';

type UseFormFieldsOptions<TField extends string> = {
  initialValues: Record<TField, string>;
  submissionId: number;
  isSubmitting: boolean;
  onSubmit: (values: Record<TField, string>) => void;
};

export function useFormFields<TField extends string>({
  initialValues,
  submissionId,
  isSubmitting,
  onSubmit,
}: UseFormFieldsOptions<TField>) {
  const [form, setForm] = useState(() => createFormState(initialValues));

  function setValue(field: TField, value: string) {
    setForm((current) => changeField(current, field, value, submissionId));
  }

  function submit() {
    // La tecla del teclado puede pedir otro envío con uno en curso. No cuenta como intento: lo
    // editado mientras tanto debe seguir ocultando los errores de lo que ya se envió.
    if (isSubmitting) {
      return;
    }
    setForm((current) => markSubmitted(current));
    onSubmit(form.values);
  }

  return { form, setValue, submit };
}
