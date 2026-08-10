"use client";

interface WorkerSelectorProps {
  suggestions: string[];
  selectedWorker: string;
  onSelect: (worker: string) => void;
}

export default function WorkerSelector({
  suggestions,
  selectedWorker,
  onSelect,
}: WorkerSelectorProps) {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">
        Suggested Workers
      </h3>

      <div className="flex flex-wrap gap-3">
        {suggestions.map((worker) => {
          const isSelected =
            selectedWorker === worker ||
            (!selectedWorker && worker === suggestions[0]);

          return (
            <button
              key={worker}
              type="button"
              onClick={() => onSelect(worker)}
              className={`px-4 py-2 rounded-lg border font-medium transition-all ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:border-blue-500"
              }`}
            >
              {worker}
            </button>
          );
        })}
      </div>
    </div>
  );
}