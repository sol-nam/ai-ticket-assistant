"use client";

import { useState } from "react";

const cases = [
  {
    keywords: ["duplicate", "supplier", "vendor"],
    meaning:
      "This error indicates that a duplicate supplier entry already exists.",

    cause:
      "The supplier/vendor ID has already been added to the item.",

    resolution:
      "Use the Find hyperlink to search the existing supplier ID. Review the supplier locations before adding a new entry. If location 001 already exists and 002 is needed, add a new supplier location instead of another supplier line.",

    notes:
      "Duplicate keys are not allowed for this PeopleSoft record definition.",
  },

  {
  keywords: ["item description", "item", "description", "cfq_cw_po_item_usage"],
  meaning:
    "Before updating an item description, you should confirm whether the item is used by other departments or active purchase orders.",
  cause:
    "Changing the description may affect inventory items, suppliers, or existing purchasing records.",
  resolution:
    "Run query CFQ_CW_PO_ITEM_USAGE in Query Viewer. Enter the Item ID with leading zeros. Review the results, including suppliers, buyer IDs, approval status, and whether multiple departments use the item. If it appears to belong to the same department and there are no active concerns, proceed with updating the description.",
  notes:
    "Check buyer IDs and supplier/location usage before making changes."
},

{
  keywords: ["item", "not found", "inventory item", "missing item"],

  meaning:
    "The inventory item could not be found during the transaction or search process.",

  cause:
    "The item may belong to a different business unit, be inactive, or not be defined for the selected inventory business unit.",

  resolution:
    "Verify the correct business unit is being used. Check the item status and confirm the item exists under the appropriate inventory business unit setup.",

  notes:
    "Items may exist in one business unit but not another. Verify inventory setup before creating a duplicate item."
}
];

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);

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