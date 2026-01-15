// tests/speech.test.ts
import { buildSpeechText } from "../lib/speech";

describe("buildSpeechText", () => {
  test("includes summary and disclaimer and keeps 'not legal advice' language", () => {
    const summary =
      "This contract is an agreement between you and the landlord for a 12-month lease.";
    const disclaimer =
      "This is an AI-generated educational summary and not legal advice.";

    const text = buildSpeechText({ summary, disclaimer });

    expect(text).toContain("agreement between you and the landlord");
    expect(text.toLowerCase()).toContain("not legal advice");
  });

  test("handles missing disclaimer by still mentioning not legal advice", () => {
    const summary = "This contract is about design work for a client.";
    const text = buildSpeechText({ summary, disclaimer: "" });

    expect(text).toContain("design work for a client");
    expect(text.toLowerCase()).toContain("not legal advice");
  });
});
