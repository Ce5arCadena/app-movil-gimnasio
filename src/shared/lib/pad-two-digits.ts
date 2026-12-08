/** 5 -> "05"; 12 -> "12". */
export function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}
