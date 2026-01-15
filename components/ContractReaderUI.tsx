"use client";

import type React from "react";
import { useState, useRef } from "react";

interface Analysis {
  summary?: string;
  keyRisks?: string;
  importantClauses?: string;
  actionItems?: string;
  rawJson?: any;
}

export default function ContractReaderUI() {
  const [contractText, setContractText] = useState("");
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFileName(file.name);
      setErrorMessage(null);
      // TODO: Implement file reading for PDF/DOCX
      // const reader = new FileReader()
      // reader.onload = (event) => {
      //   setContractText(event.target?.result as string)
      // }
      // reader.readAsText(file)
    }
  };

  const handleAnalyze = async () => {
    setErrorMessage(null);

    if (!contractText.trim() && !selectedFileName) {
      setErrorMessage("Please paste contract text or upload a file to analyze.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contractText }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Analysis failed");
      }

      const data = await response.json();

      setAnalysis({
        summary: data.analysis?.summary,
        keyRisks: data.analysis?.risks,
        importantClauses: data.analysis?.key_points,
        actionItems: data.analysis?.questions,
        rawJson: data,
      });
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to analyze contract. Please try again.");
      console.error("Analysis error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-slate-950 font-bold text-lg flex-shrink-0">
              CR
            </div>
            <div>
              <h1 className="text-2xl font-bold text-balance">Contract Reader AI</h1>
              <p className="text-sm text-slate-400 mt-1 text-pretty">
                Before you sign, let AI explain every clause in language that a 12-year-old could
                understand.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-slate-300">
              Beta
            </span>
          </div>
        </header>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left column: Contract input */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl shadow-black/50 p-6">
            <h2 className="text-lg font-semibold mb-4">Contract Input</h2>

            {/* Upload section */}
            <div className="mb-6">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={handleOpenFileDialog}
                  className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-750 text-sm font-medium transition-colors"
                >
                  Upload Contract (PDF / DOCX)
                </button>

                <button
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  className="px-6 py-2 rounded-full bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-500/50 text-slate-950 font-semibold text-sm transition-colors disabled:cursor-not-allowed"
                >
                  {isLoading ? "Analyzing…" : "Analyze Contract"}
                </button>
              </div>

              {selectedFileName && (
                <p className="text-xs text-slate-400 mt-2 truncate">Selected: {selectedFileName}</p>
              )}

              <p className="text-xs text-slate-500 mt-2">You can paste text or upload a file.</p>
            </div>

            {/* Paste contract textarea */}
            <div className="mb-4">
              <label htmlFor="contract-text" className="block text-sm font-medium mb-2">
                Paste Contract Text
              </label>
              <textarea
                id="contract-text"
                value={contractText}
                onChange={(e) => {
                  setContractText(e.target.value);
                  setErrorMessage(null);
                }}
                placeholder="Paste the full contract here…"
                className="w-full h-64 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-y text-sm placeholder:text-slate-500 outline-none transition-colors"
              />
              <p className="text-xs text-slate-500 mt-2">
                Tip: Remove any personal details if you don&apos;t want them analyzed.
              </p>
            </div>

            {/* Error message */}
            {errorMessage && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-red-950/50 border border-red-900/50 text-red-400 text-sm">
                {errorMessage}
              </div>
            )}
          </div>

          {/* Right column: Analysis results */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl shadow-black/50 p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Analysis</h2>
              <p className="text-xs text-slate-500 mt-1">(AI-generated, not legal advice)</p>
            </div>

            {!analysis ? (
              /* Empty state */
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="text-6xl mb-4">📝</div>
                <p className="text-sm text-slate-400 max-w-sm text-balance">
                  Run an analysis to see a summary, key risks, and important clauses.
                </p>
              </div>
            ) : (
              /* Results layout */
              <div className="space-y-4">
                {/* Summary */}
                {analysis.summary && (
                  <div className="rounded-xl bg-slate-800/50 border border-slate-700 p-4">
                    <h3 className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-2">
                      Summary
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed">{analysis.summary}</p>
                  </div>
                )}

                {/* Two-column grid for Key risks and Important clauses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Key risks */}
                  {analysis.keyRisks && (
                    <div className="rounded-xl bg-slate-800/50 border border-slate-700 p-4">
                      <h3 className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-2">
                        Key Risks
                      </h3>
                      <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                        {analysis.keyRisks}
                      </div>
                    </div>
                  )}

                  {/* Important clauses */}
                  {analysis.importantClauses && (
                    <div className="rounded-xl bg-slate-800/50 border border-slate-700 p-4">
                      <h3 className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-2">
                        Important Clauses
                      </h3>
                      <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                        {analysis.importantClauses}
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested next steps */}
                {analysis.actionItems && (
                  <div className="rounded-xl bg-slate-800/50 border border-slate-700 p-4">
                    <h3 className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-2">
                      Questions to Ask
                    </h3>
                    <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                      {analysis.actionItems}
                    </div>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <p className="text-xs text-slate-500 text-center">
                    This is an AI-generated educational summary and not legal advice. Please consult
                    a qualified attorney before signing important contracts.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
