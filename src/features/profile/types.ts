export type Profile = {
  name: string;
  email: string;
  phone: string;
  // AAAA-MM-DD
  join_date: string;
  // El contrato no promete null aquí, pero admitirlo evita mostrar "null kg".
  initial_weight: number | null;
  height_cm: number | null;
  gym: { name: string };
};
