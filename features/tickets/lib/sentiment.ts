export type SentimentTone = "positive" | "neutral" | "negative";

export function getSentimentTone(score: number): SentimentTone {
  if (score >= 25) return "positive";
  if (score <= -25) return "negative";
  return "neutral";
}

export function formatSentiment(score: number): string {
  return score > 0 ? `+${score}` : `${score}`;
}
