import React, { useState } from "react";
import CaseForm from "./components/CaseForm";
import CaseResult from "./components/CaseResult";

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4 text-center">Court Case Fetcher</h1>
        <CaseForm setResult={setResult} setError={setError} />
        {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
        {result && <CaseResult data={result} />}
      </div>
    </div>
  );
}

export default App;
