export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 64;

export interface PasswordRule {
  id: string;
  message: string;
  // Versión corta para la lista de requisitos.
  requirement: string;
  isMet: (password: string) => boolean;
}

export const PASSWORD_MISMATCH_MESSAGE = 'Las contraseñas no coinciden';

export const PASSWORD_RULES: readonly PasswordRule[] = [
  {
    id: 'min-length',
    message: `Debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`,
    requirement: `Mínimo ${MIN_PASSWORD_LENGTH} caracteres`,
    isMet: (password) => password.length >= MIN_PASSWORD_LENGTH,
  },
  {
    id: 'max-length',
    message: `Debe tener máximo ${MAX_PASSWORD_LENGTH} caracteres`,
    requirement: `Máximo ${MAX_PASSWORD_LENGTH} caracteres`,
    isMet: (password) => password.length <= MAX_PASSWORD_LENGTH,
  },
  {
    id: 'uppercase',
    message: 'Debe incluir una mayúscula',
    requirement: 'Una mayúscula',
    isMet: (password) => /\p{Lu}/u.test(password),
  },
  {
    id: 'lowercase',
    message: 'Debe incluir una minúscula',
    requirement: 'Una minúscula',
    isMet: (password) => /\p{Ll}/u.test(password),
  },
  {
    id: 'number',
    message: 'Debe incluir un número',
    requirement: 'Un número',
    isMet: (password) => /\p{N}/u.test(password),
  },
  {
    id: 'symbol',
    message: 'Debe incluir un símbolo',
    requirement: 'Un símbolo',
    // Replica el criterio por defecto de Laravel (espacios, signos y símbolos); el servidor valida de verdad.
    isMet: (password) => /[\p{Z}\p{S}\p{P}]/u.test(password),
  },
];

/** Reglas que la contraseña incumple; lista vacía si cumple todas. No sustituye al servidor. */
export function getBrokenPasswordRules(password: string): PasswordRule[] {
  return PASSWORD_RULES.filter((rule) => !rule.isMet(password));
}

/** Estado de cada regla para la lista de requisitos. Con la contraseña vacía ninguna se da por cumplida. */
export function getPasswordRequirements(password: string): { label: string; met: boolean }[] {
  return PASSWORD_RULES.map((rule) => ({
    label: rule.requirement,
    met: password !== '' && rule.isMet(password),
  }));
}

export function passwordsMatch(password: string, confirmation: string): boolean {
  return password === confirmation;
}
