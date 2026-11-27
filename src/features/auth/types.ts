import type { FormErrors } from '@/core/api';

// Cuerpo de POST /login (contrato 1.3). La respuesta es el AuthResult de core/session.
export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginErrors = FormErrors<keyof LoginCredentials>;

// Cuerpo de PATCH /me/password (contrato 1.5).
export type PasswordChange = {
  current_password: string;
  password: string;
  password_confirmation: string;
};

export type PasswordChangeErrors = FormErrors<keyof PasswordChange>;
