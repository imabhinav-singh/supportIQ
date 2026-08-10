/**
 * Simulates an LLM streaming response by revealing `fullText` word-by-word
 * at a randomized cadence. Returns a cancel function so callers can stop
 * mid-stream (e.g. if the panel closes).
 *
 * Timing jitter uses `Math.random()` — safe here since this only runs in
 * response to a user action in the browser, never during server rendering,
 * so there's no hydration-mismatch risk.
 */
export function streamMockText(
  fullText: string,
  onChunk: (partialText: string) => void,
  onDone: () => void,
): () => void {
  const tokens = fullText.split(/(\s+)/);
  let index = 0;
  let cancelled = false;
  let timeoutId: ReturnType<typeof setTimeout>;

  function tick() {
    if (cancelled) return;

    index += 1;
    onChunk(tokens.slice(0, index).join(""));

    if (index < tokens.length) {
      const delay = 12 + Math.random() * 28;
      timeoutId = setTimeout(tick, delay);
    } else {
      onDone();
    }
  }

  timeoutId = setTimeout(tick, 20);

  return () => {
    cancelled = true;
    clearTimeout(timeoutId);
  };
}
