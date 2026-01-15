// lib/speech.ts

type SpeechInput = {
  summary: string;
  disclaimer: string;
};

export function buildSpeechText({ summary, disclaimer }: SpeechInput): string {
  const safeSummary = (summary || "").trim();

  const baseDisclaimer =
    (disclaimer || "").trim() ||
    "This is an AI-generated educational summary and not legal advice. Please consult a qualified attorney for legal questions.";

  const normalizedDisclaimer = baseDisclaimer.toLowerCase().includes("not legal advice")
    ? baseDisclaimer
    : baseDisclaimer + " This is not legal advice.";

  const parts: string[] = [];

  if (safeSummary) {
    parts.push(safeSummary);
  }

  parts.push(`Note: ${normalizedDisclaimer}`);

  return parts.join("\n\n");
}
