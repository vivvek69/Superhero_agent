"use client";

import AIAnalysisCard from "./AIAnalysisCard";
import { useBooking } from "../hooks/useBooking";

export default function BookingForm() {
  const {
    formData,
    updateField,
    analysis,
    analyze,
    analyzing,
    submit,
    loading,
    error,
    result,
  } = useBooking();

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        AI Booking Assistant
      </h1>

      {/* Task Name */}
      <div>
        <label className="block mb-2 font-medium">Task Name</label>
        <input
          type="text"
          value={formData.task_name}
          onChange={(e) => updateField("task_name", e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="Enter task name"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block mb-2 font-medium">Description</label>
        <textarea
          rows={5}
          value={formData.description}
          onChange={(e) => {
            updateField("description", e.target.value);
            analyze();
          }}
          className="w-full border rounded-lg p-3"
          placeholder="Describe your task..."
        />
      </div>

      {/* AI Suggestions */}
      <AIAnalysisCard
        suggestions={analysis?.worker_type_suggestions || []}
        confidence={analysis?.confidence || 0}
        selectedWorker={formData.worker_type || ""}
        onSelectWorker={(worker) => updateField("worker_type", worker)}
        loading={analyzing}
      />

      {/* Duration */}
      <div>
        <label className="block mb-2 font-medium">
          Duration (Minutes)
        </label>
        <input
          type="number"
          value={formData.duration}
          onChange={(e) =>
            updateField("duration", Number(e.target.value))
          }
          className="w-full border rounded-lg p-3"
        />
      </div>

      {/* Booking Type */}
      <div>
        <label className="block mb-2 font-medium">
          Booking Type
        </label>

        <select
          value={formData.booking_type}
          onChange={(e) =>
            updateField(
              "booking_type",
              e.target.value as "CALL_NOW" | "SCHEDULE_LATER"
            )
          }
          className="w-full border rounded-lg p-3"
        >
          <option value="CALL_NOW">Call Now</option>
          <option value="SCHEDULE_LATER">Schedule Later</option>
        </select>
      </div>

      {/* Schedule Fields */}
      {formData.booking_type === "SCHEDULE_LATER" && (
        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            value={formData.scheduled_date || ""}
            onChange={(e) =>
              updateField("scheduled_date", e.target.value)
            }
            className="border rounded-lg p-3"
          />

          <input
            type="time"
            value={formData.scheduled_time || ""}
            onChange={(e) =>
              updateField("scheduled_time", e.target.value)
            }
            className="border rounded-lg p-3"
          />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      <button
        onClick={submit}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
      >
        {loading ? "Creating Booking..." : "Create Booking"}
      </button>

      {result && (
        <div className="mt-6 rounded-lg border border-green-300 bg-green-50 p-4">
          <h2 className="text-xl font-bold text-green-700 mb-3">
            ✅ Booking Created Successfully
          </h2>

          <p>
            <strong>Booking ID:</strong> {result.booking_id}
          </p>

          <p>
            <strong>Status:</strong> {result.status}
          </p>

          <p>
            <strong>Assigned Worker:</strong>{" "}
            {result.assigned_worker || formData.worker_type || "Not Assigned"}
          </p>
        </div>
      )}
    </div>
  );
}