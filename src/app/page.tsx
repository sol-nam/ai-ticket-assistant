"use client";

import { useState } from "react";
import { cases, type TroubleshootingCase } from "@/data/cases";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<TroubleshootingCase | null>(null);

  const handleAnalyze = () => {
    const lowerInput = input.toLowerCase();

    const matchedCase = cases.find((c) =>
      c.keywords.some((keyword) =>
        lowerInput.includes(keyword)
      )
    );

    if (matchedCase) {
      setResult(matchedCase);
    } else {
      setResult({
        keywords: [],
        meaning: "No matching issue found.",
        cause: "The knowledge base does not contain this issue yet.",
        resolution:
          "Please investigate manually or add a new troubleshooting case.",
        notes: "This can be expanded later with AI or database search.",
      });
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          ERP Troubleshooting Assistant
        </h1>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste ERP error message here..."
          className="w-full h-64 p-4 border rounded-lg bg-white"
        />

        <button
          onClick={handleAnalyze}
          className="mt-4 px-6 py-3 bg-black text-white rounded-lg"
        >
          Analyze Issue
        </button>

        {result && (
          <div className="mt-6 bg-white border rounded-lg p-6 space-y-4">
            <div>
              <h2 className="font-bold text-lg">
                Meaning
              </h2>
              <p>{result.meaning}</p>
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Possible Cause
              </h2>
              <p>{result.cause}</p>
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Suggested Resolution
              </h2>
              <p>{result.resolution}</p>
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Notes
              </h2>
              <p>{result.notes}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}