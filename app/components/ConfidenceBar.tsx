"use client";

interface ConfidenceBarProps {
  confidence: number;
}

export default function ConfidenceBar({
  confidence,
}: ConfidenceBarProps) {
  const value = Math.max(0, Math.min(confidence, 100));

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-gray-700">
          AI Confidence
        </span>
        <span className="font-semibold text-blue-600">
          {value}%
        </span>
      </div>

      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}