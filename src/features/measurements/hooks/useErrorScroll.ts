import { useRef } from 'react';
import type { LayoutChangeEvent, ScrollViewInstance } from 'react-native';

import { space } from '@/shared/theme';

import type { MeasurementErrors } from '../measurement-errors';
import { findFirstErrorSection, type FormSection } from '../measurement-sections';

// Lleva el scroll del formulario al primer error tras un envío fallido: a su sección, o al inicio
// si el error es del aviso de arriba o de la fecha. Las posiciones se miden al dibujar cada sección.
export function useErrorScroll() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const sectionTops = useRef<Partial<Record<FormSection, number>>>({});

  function trackSection(section: FormSection) {
    return (event: LayoutChangeEvent) => {
      sectionTops.current[section] = event.nativeEvent.layout.y;
    };
  }

  function scrollToFirstError(errors: MeasurementErrors) {
    const section = findFirstErrorSection(errors);
    const sectionTop = section === null ? 0 : (sectionTops.current[section] ?? 0);
    scrollRef.current?.scrollTo({ y: Math.max(0, sectionTop - space.md), animated: true });
  }

  return { scrollRef, trackSection, scrollToFirstError };
}
