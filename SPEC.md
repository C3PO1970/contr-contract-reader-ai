# Contract Reader – SPEC (V1.1)

## Purpose

Help non-lawyers quickly understand the most important parts of a contract.

The app should:

- Let a user upload a contract (PDF, DOCX, or paste text).
- Send the contract text to an LLM (OpenAI for now) to analyze it.
- Return a clear, structured explanation:
  - Summary (5–7 bullet points)
  - "Key things you are agreeing to"
  - "Potential risks or red flags"
  - "Questions to ask before signing"
  - "Disclaimer: not legal advice"
- Let the user LISTEN to the summary read out loud using browser text-to-speech.
- Display the analysis in a clean, modern UI.
- Optionally allow the user to email the result to themselves.
- Later: logged-in users can see a history of past analyses.

## Target Users

- Students (leases, internships)
- Freelancers (client agreements)
- Regular people (gym, phone, and service contracts)

## Core Flows (V1.1)

### 1. Home / Upload

- Hero section: "Understand any contract in minutes."
- User can:
  - Paste contract text into a large textarea.
  - (Later) Upload a file; for V1 the focus is text paste.
- Form fields:
  - `contractText` (required)
  - `userEmail` (optional)
- Button: "Analyze my contract".
- On click:
  - Validate that some text exists (e.g., at least 20 characters).
  - Show a loading state on the button.
  - Send a POST request to `/api/analyze` with `{ contractText, userEmail }`.

### 2. Analysis Display

After a successful response from `/api/analyze`, the page should show a "summary section" with four cards:

1. **Summary**
   - A paragraph or multi-line text of the main points of the contract.
2. **Key things you are agreeing to**
   - A paragraph or bullet-style text describing main obligations.
3. **Potential risks or red flags**
   - A paragraph listing possible concerns.
   - If the LLM provides nothing, show a default message like:
     "No obvious red flags detected, but consider consulting a lawyer for important documents."
4. **Questions to ask before signing**
   - A paragraph or bullet-style text of questions the user may want to ask.

At the bottom of the analysis section, always show a disclaimer line:

> "This is an AI-generated educational summary and not legal advice."

### 2b. Listen to Summary (Text-to-Speech)

- Inside the Summary card, show a button labeled something like "Listen to this summary".
- This button should:
  - Use `window.speechSynthesis` on the client side.
  - When clicked:
    - If speech is not currently playing, speak a combined text that includes:
      - The summary
      - A short "Note:" that includes the disclaimer (with the phrase "not legal advice").
    - If speech is already playing, clicking should stop the speech.

## Data Model (Conceptual V1)

### ContractAnalysis

- `id: string`
- `created_at: Date`
- `original_text: string` (trimmed)
- `summary: string`
- `key_points: string`
- `risks: string`
- `questions: string`
- `disclaimer: string`
- `emailed_to: string | null`

## API Contract

### POST `/api/analyze`

**Request body (JSON):**

```json
{
  "contractText": "string, required, full contract text",
  "userEmail": "string or null"
}
```

**Response (JSON):**

```json
{
  "analysis": {
    "id": "string",
    "created_at": "ISO date string",
    "original_text": "string",
    "summary": "string",
    "key_points": "string",
    "risks": "string",
    "questions": "string",
    "disclaimer": "string",
    "emailed_to": "string or null"
  }
}
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI API (GPT-4o-mini)

## Future Enhancements

- PDF/DOCX file upload and parsing
- User authentication
- Analysis history
- Email delivery of results
- Multi-language support
