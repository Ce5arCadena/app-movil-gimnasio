const MAX_INITIALS = 2;

// Primeras letras de las dos primeras palabras: "Ana María López" => "AM".
export function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  return words
    .slice(0, MAX_INITIALS)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}
