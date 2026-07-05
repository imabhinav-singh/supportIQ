/** Basic RFC-5322-ish email check, suitable for client-side hints only. */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Returns true when a string is empty or only whitespace. */
export function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

/** Clamps a number between a minimum and maximum (inclusive). */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
