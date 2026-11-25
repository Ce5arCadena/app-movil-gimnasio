const TIME_PATTERN = /T(\d{2}:\d{2})/;

// La hora se extrae del texto: convertirla con Date la movería a la zona del teléfono.
// Si el texto no trae hora se devuelve tal cual.

/** '2026-11-20T09:00:00-05:00' -> "09:00", sin convertir la zona. */
export function formatTime(instant: string): string {
  const match = TIME_PATTERN.exec(instant);
  return match?.[1] ?? instant;
}
