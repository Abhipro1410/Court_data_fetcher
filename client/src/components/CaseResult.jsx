import React from "react";

function CaseResult({ data }) {
  return (
    <div className="mt-6 p-4 border rounded bg-gray-50 space-y-2">
      <p><strong>Parties:</strong> {data.parties}</p>
      <p><strong>Filing Date:</strong> {data.filingDate || "N/A"}</p>
      <p><strong>Hearing Date:</strong> {data.hearingDate || "N/A"}</p>
      {data.pdfUrl && (
        <p>
          <strong>PDF:</strong>{" "}
          <a href={data.pdfUrl} className="text-blue-600 underline" target="_blank" rel="noreferrer">
            Download
          </a>
        </p>
      )}
    </div>
  );
}

export default CaseResult;
