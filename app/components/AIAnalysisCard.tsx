"use client";

import WorkerSelector from "./WorkerSelector";
import ConfidenceBar from "./ConfidenceBar";

interface AIAnalysisCardProps {
  suggestions: string[];
  confidence: number;
  selectedWorker: string;
  onSelectWorker: (worker: string) => void;
  loading?: boolean;
}

export default function AIAnalysisCard({
  suggestions,
  confidence,
  selectedWorker,
  onSelectWorker,
  loading = false,
}: AIAnalysisCardProps) {
  if (loading) {
    return (
      <div className="border rounded-xl p-5 bg-white mt-4">
        <p className="text-sm text-gray-500">
          🤖 Analyzing description...
        </p>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        🤖 AI Suggestions
      </h2>

      <WorkerSelector
        suggestions={suggestions}
        selectedWorker={selectedWorker}
        onSelect={onSelectWorker}
      />

      <div className="mt-5">
        <ConfidenceBar confidence={confidence} />
      </div>
    </div>
  );
}