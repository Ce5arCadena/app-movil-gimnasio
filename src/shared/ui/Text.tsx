import type { ReactNode } from 'react';
import { Text as NativeText } from 'react-native';

const variantClasses = {
  title: 'font-sans-semibold text-2xl text-ink',
  heading: 'font-sans-semibold text-lg text-ink',
  body: 'font-sans text-base text-ink',
  label: 'font-sans-medium text-sm text-ink',
  caption: 'font-sans text-sm text-ink-soft',
  error: 'font-sans text-sm text-danger',
} as const;

export type TextVariant = keyof typeof variantClasses;

export type TextProps = {
  variant?: TextVariant;
  children: ReactNode;
};

export function Text({ variant = 'body', children }: TextProps) {
  return <NativeText className={variantClasses[variant]}>{children}</NativeText>;
}
