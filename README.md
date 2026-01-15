# Contract Reader AI

AI-powered contract analysis that helps non-lawyers understand what they're agreeing to.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Features

- **Paste Contract Text** – Paste any contract and get an instant breakdown
- **AI Analysis** – GPT-4o-mini extracts key points, risks, and questions
- **Plain English** – Results explained in language a 12-year-old could understand
- **Clean UI** – Modern dark theme, mobile responsive

## Demo

> Before you sign, let AI explain every clause.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** OpenAI API (GPT-4o-mini)

## Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/contra-contract-reader-ai.git
cd contra-contract-reader-ai

# Install dependencies
npm install
```

### Environment Setup

Create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
contra-contract-reader-ai/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts      # AI analysis endpoint
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   └── ContractReaderUI.tsx  # Main UI component
├── lib/
│   ├── analysis.ts           # Analysis utilities
│   └── speech.ts             # Text-to-speech utilities
├── tests/
│   ├── analysis.test.ts      # Analysis tests
│   └── speech.test.ts        # Speech tests
├── .gitignore
├── package.json
├── README.md
├── SPEC.md
├── tailwind.config.ts
└── tsconfig.json
```

## How It Works

1. User pastes contract text
2. Frontend calls `/api/analyze`
3. OpenAI analyzes and returns:
   - **Summary** – Main points of the contract
   - **Key Points** – What you're agreeing to
   - **Risks** – Potential red flags
   - **Questions** – What to ask before signing
4. Results displayed in a clean card layout

## Important Notes

⚠️ **Not Legal Advice** – This is an educational AI summary. Always consult a qualified attorney before signing important contracts.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License – see [LICENSE](LICENSE) for details.

## Acknowledgments

- OpenAI for the GPT-4o-mini model
- Tailwind CSS for the styling framework
- Next.js team for the excellent framework
