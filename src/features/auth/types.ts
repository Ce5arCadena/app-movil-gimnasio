// Cuerpo de POST /login (contrato 1.3). La respuesta es el AuthResult de core/session.
export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginErrors = {
  email?: string;
  password?: string;
  // Error que no pertenece a ningún campo.
  general?: string;
};
