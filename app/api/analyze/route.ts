import { NextResponse } from "next/server";
import OpenAI from "openai";
import { buildAnalysisObject } from "@/lib/analysis";

export const runtime = "edge";

const systemPrompt = `
You are an expert contract analyst.
Your job is to read the user's contract text and produce a clean JSON output
matching exactly these fields:

{
  "summary": "...",
  "key_points": "...",
  "risks": "...",
  "questions": "..."
}

DO NOT invent clauses. Only summarize what exists.
NEVER output legal advice.
Keep everything in plain language that a 12-year-old could understand.
`;

export async function POST(req: Request) {
  try {
    const { contractText, userEmail = null } = await req.json();

    if (!contractText || contractText.length < 20) {
      return NextResponse.json(
        { error: "Contract text is too short or missing." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      console.error("Missing OPENAI_API_KEY in environment");
      return NextResponse.json(
        { error: "Server is not configured with an OpenAI API key." },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `Here is the contract text to analyze:\n\n${contractText}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const message = completion.choices[0]?.message;

    if (!message) {
      throw new Error("No message returned from OpenAI.");
    }

    let contentText = "";

    if (typeof message.content === "string") {
      contentText = message.content;
    } else if (Array.isArray(message.content)) {
      contentText = (message.content as any[])
        .map((part: any) => (typeof part === "string" ? part : part?.text ?? ""))
        .join("");
    }

    if (!contentText) {
      throw new Error("Empty content returned from OpenAI.");
    }

    let raw: {
      summary?: string | string[];
      key_points?: string | string[];
      risks?: string | string[];
      questions?: string | string[];
    };

    try {
      raw = JSON.parse(contentText);
    } catch (e) {
      console.error("Failed to parse JSON from OpenAI:", contentText);
      throw new Error("OpenAI returned invalid JSON.");
    }

    const analysis = buildAnalysisObject({
      originalText: contractText,
      raw,
      emailedTo: userEmail,
    });

    return NextResponse.json({ analysis }, { status: 200 });
  } catch (err: any) {
    console.error("Error in /api/analyze:", err);

    return NextResponse.json(
      {
        error: err?.message || "An unexpected error occurred while analyzing the contract.",
      },
      { status: 500 }
    );
  }
}
