import type { FormErrors } from '@/core/api';

// Cuerpo de POST /login (contrato 1.3). La respuesta es el AuthResult de core/session.
export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginErrors = FormErrors<keyof LoginCredentials>;

export type NewPassword = {
  password: string;
  password_confirmation: string;
};

export type NewPasswordErrors = FormErrors<keyof NewPassword>;

// Cuerpo de PATCH /me/password (contrato 1.5).
export type PasswordChange = NewPassword & {
  current_password: string;
};

export type PasswordChangeErrors = FormErrors<keyof PasswordChange>;

// Cuerpo de POST /forgot-password (contrato 1.7).
export type PasswordRecovery = {
  email: string;
};

export type PasswordRecoveryErrors = FormErrors<keyof PasswordRecovery>;

// Lo que trae el enlace del correo, ya decodificado.
export type ResetLink = {
  email: string;
  token: string;
};

// Cuerpo de POST /reset-password (contrato 1.2).
export type PasswordReset = ResetLink & NewPassword;

export type LinkProblem = {
  // Incompleto o dañado, o vencido o ya usado.
  kind: 'damaged' | 'expired';
  message: string;
  explanation: string;
};
