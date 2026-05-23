"use client";

import { useState } from "react";

export default function PredictorForm() {
  const [rank, setRank] = useState("");
  const [result, setResult] = useState<string[]>([]);

  const predict = () => {
    const r = Number(rank);

    if (r <= 1000) {
      setResult([
        "IIT Madras",
        "IIT Bombay",
        "IIT Delhi",
      ]);
    } else if (r <= 5000) {
      setResult([
        "NIT Trichy",
        "NIT Surathkal",
        "NIT Warangal",
      ]);
    } else {
      setResult([
        "VIT Vellore",
        "SRM University",
        "Amrita University",
      ]);
    }
  };

  return (
    <div className="max-w-xl">
      <input
        type="number"
        placeholder="Enter Rank"
        value={rank}
        onChange={(e) => setRank(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <button
        onClick={predict}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Predict Colleges
      </button>

      <ul className="mt-6 space-y-2">
        {result.map((college) => (
          <li
            key={college}
            className="border p-3 rounded"
          >
            {college}
          </li>
        ))}
      </ul>
    </div>
  );
}