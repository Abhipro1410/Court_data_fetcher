import React, { useState } from "react";
import api from "../api";

function CaseForm({ setResult, setError }) {
  const [formData, setFormData] = useState({
    caseType: "",
    caseNumber: "",
    filingYear: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError("");

    try {
      const res = await api.post("/court/fetch", formData);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="caseType"
        placeholder="Case Type (e.g. CHI)"
        className="w-full p-2 border rounded"
        value={formData.caseType}
        onChange={handleChange}
        required
      />
      <input
        name="caseNumber"
        placeholder="Case Number"
        className="w-full p-2 border rounded"
        value={formData.caseNumber}
        onChange={handleChange}
        required
      />
      <input
        name="filingYear"
        placeholder="Filing Year (e.g. 2022)"
        className="w-full p-2 border rounded"
        value={formData.filingYear}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Fetch Case Data
      </button>
    </form>
  );
}

export default CaseForm;
