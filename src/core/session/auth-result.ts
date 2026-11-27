const MEMBER_ROLE = 'MEMBER';

// Respuesta de login y refresh según el contrato: los campos van arriba, sin `data`.
export type AuthResult = {
  token: string;
  role: string;
  must_change_password: boolean;
  user: {
    id: number;
    name: string;
    email: string;
    gym_id: number;
  };
};

export type AuthDecision = 'rejected' | 'must-change-password' | 'signed-in';

export type AcceptedDecision = Exclude<AuthDecision, 'rejected'>;

export function decideAuth(result: AuthResult): AuthDecision {
  if (result.role !== MEMBER_ROLE) {
    return 'rejected';
  }
  if (result.must_change_password) {
    return 'must-change-password';
  }
  return 'signed-in';
}
