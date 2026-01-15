// tests/analysis.test.ts
import { buildAnalysisObject } from "../lib/analysis";

type RawLLMResponse = {
  summary?: string | string[];
  key_points?: string | string[];
  risks?: string | string[];
  questions?: string | string[];
};

describe("buildAnalysisObject", () => {
  const fakeRaw: RawLLMResponse = {
    summary: [
      "This contract is an agreement between a client and a service provider.",
      "It covers services, payment, and basic responsibilities.",
    ],
    key_points: [
      "You agree to provide design services.",
      "Client agrees to pay a fixed fee within 30 days.",
    ],
    risks: ["Late payment penalties are not clearly capped."],
    questions: ["Can late payment penalties be limited or capped?"],
  };

  test("returns a normalized analysis object with all required fields", () => {
    const result = buildAnalysisObject({
      originalText: "Some contract text here that is definitely long enough.",
      raw: fakeRaw,
      emailedTo: "user@example.com",
    });

    expect(typeof result.id).toBe("string");
    expect(result.id.length).toBeGreaterThan(0);

    expect(result.created_at instanceof Date).toBe(true);

    expect(result.original_text).toBe(
      "Some contract text here that is definitely long enough."
    );

    expect(typeof result.summary).toBe("string");
    expect(typeof result.key_points).toBe("string");
    expect(typeof result.risks).toBe("string");
    expect(typeof result.questions).toBe("string");
    expect(typeof result.disclaimer).toBe("string");

    expect(result.summary.length).toBeGreaterThan(20);
    expect(result.key_points.length).toBeGreaterThan(20);

    expect(result.disclaimer.toLowerCase()).toContain("not legal advice");
    expect(result.emailed_to).toBe("user@example.com");
  });

  test("throws if originalText is empty or too short", () => {
    expect(() =>
      buildAnalysisObject({
        originalText: "",
        raw: fakeRaw,
        emailedTo: null,
      })
    ).toThrow();

    expect(() =>
      buildAnalysisObject({
        originalText: "Too short",
        raw: fakeRaw,
        emailedTo: null,
      })
    ).toThrow();
  });

  test("handles missing optional fields with safe defaults", () => {
    const minimalRaw: RawLLMResponse = {
      summary: ["Only a summary was returned."],
    };

    const result = buildAnalysisObject({
      originalText:
        "This is a longer contract text that should be accepted for normalization.",
      raw: minimalRaw,
      emailedTo: null,
    });

    expect(result.summary.toLowerCase()).toContain("only a summary");
    expect(result.key_points.length).toBeGreaterThan(0);
    expect(result.risks.length).toBeGreaterThan(0);
    expect(result.questions.length).toBeGreaterThan(0);

    expect(result.disclaimer.toLowerCase()).toContain("not legal advice");
  });
});
