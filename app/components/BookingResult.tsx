"use client";

import { BookingResponse } from "../types/booking";

interface BookingResultProps {
  result: BookingResponse | null;
  onReset: () => void;
}

export default function BookingResult({
  result,
  onReset,
}: BookingResultProps) {
  if (!result) return null;

  return (
    <div className="max-w-2xl mx-auto mt-6 rounded-xl border border-green-200 bg-green-50 p-6">

      <h2 className="text-2xl font-bold text-green-700 mb-4">
        ✅ Booking Created Successfully
      </h2>

      <div className="space-y-3">

        <div>
          <span className="font-semibold">Booking ID:</span>{" "}
          {result.booking_id}
        </div>

        <div>
          <span className="font-semibold">Assigned Worker:</span>{" "}
          {result.assigned_worker}
        </div>

        <div>
          <span className="font-semibold">Status:</span>{" "}
          {result.status}
        </div>

      </div>

      <button
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Create Another Booking
      </button>

    </div>
  );
}