/**
 * Deterministic PRNG (mulberry32) — used for generating mock data that must
 * be identical on the server and the client. `Math.random()` is unsafe for
 * this because the server and client are separate processes and would
 * produce different values, causing a hydration mismatch.
 */
export function mulberry32(seed: number) {
  let state = seed | 0;
  return function random() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Turns an arbitrary string into a stable numeric seed for `mulberry32`. */
export function hashStringToSeed(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
