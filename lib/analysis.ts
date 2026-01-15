// lib/analysis.ts

export type RawLLMResponse = {
  summary?: string | string[];
  key_points?: string | string[];
  risks?: string | string[];
  questions?: string | string[];
};

export type ContractAnalysis = {
  id: string;
  created_at: Date;
  original_text: string;
  summary: string;
  key_points: string;
  risks: string;
  questions: string;
  disclaimer: string;
  emailed_to: string | null;
};

type BuildAnalysisParams = {
  originalText: string;
  raw: RawLLMResponse;
  emailedTo: string | null;
};

function normalizeField(value: string | string[] | undefined): string {
  if (!value) return "";
  if (Array.isArray(value)) {
    return value.join("\n• ");
  }
  return value;
}

export function buildAnalysisObject({
  originalText,
  raw,
  emailedTo,
}: BuildAnalysisParams): ContractAnalysis {
  const trimmed = (originalText || "").trim();

  if (!trimmed || trimmed.length < 20) {
    throw new Error("originalText is too short to be a valid contract.");
  }

  const summary =
    normalizeField(raw.summary) ||
    "This contract involves an agreement between two or more parties.";

  const keyPoints =
    normalizeField(raw.key_points) ||
    "Key terms are not clearly specified by the AI. Review payment, duration, termination, and responsibilities carefully.";

  const risks =
    normalizeField(raw.risks) ||
    "No specific risks were identified by the AI, but you should still check for unclear fees, automatic renewals, or one-sided obligations.";

  const questions =
    normalizeField(raw.questions) ||
    "Consider asking for clarification on payment terms, termination conditions, and what happens in case of disputes.";

  let disclaimer =
    "This is an AI-generated educational summary and not legal advice. Please consult a qualified attorney before signing important contracts.";

  if (!disclaimer.toLowerCase().includes("not legal advice")) {
    disclaimer +=
      " This summary is not legal advice and should not replace consultation with a licensed attorney.";
  }

  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `contract_${Date.now()}`;

  const created_at = new Date();

  return {
    id,
    created_at,
    original_text: trimmed,
    summary,
    key_points: keyPoints,
    risks,
    questions,
    disclaimer,
    emailed_to: emailedTo,
  };
}
