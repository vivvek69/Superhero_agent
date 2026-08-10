import { useState } from "react";
import { analyzeBooking, createBooking } from "../services/bookingApi";
import {
  BookingRequest,
  AnalysisResponse,
  BookingResponse,
} from "../types/booking";

const initialForm: BookingRequest = {
  task_name: "",
  description: "",
  duration: 30,
  booking_type: "CALL_NOW",
  scheduled_date: "",
  scheduled_time: "",
  worker_type: "",
};

export const useBooking = () => {
  const [formData, setFormData] = useState<BookingRequest>(initialForm);

  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);

  const [result, setResult] = useState<BookingResponse | null>(null);

  const [loading, setLoading] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);

  const [error, setError] = useState("");

  const updateField = (
    field: keyof BookingRequest,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const analyze = async () => {
    if (formData.description.trim().length < 10) {
      setAnalysis(null);
      return;
    }

    try {
      setAnalyzing(true);

      const payload: BookingRequest = {
        ...formData,
      };

      if (payload.booking_type === "CALL_NOW") {
        delete payload.scheduled_date;
        delete payload.scheduled_time;
      }

      if (!payload.worker_type) {
        delete payload.worker_type;
      }

      const response = await analyzeBooking(payload);

      setAnalysis(response);

      // Auto-select first suggested worker
      if (
        response.worker_type_suggestions &&
        response.worker_type_suggestions.length > 0 &&
        !formData.worker_type
      ) {
        setFormData((prev) => ({
          ...prev,
          worker_type: response.worker_type_suggestions[0],
        }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const submit = async () => {
    try {
      setLoading(true);
      setError("");

      const payload: BookingRequest = {
        ...formData,
      };

      if (payload.booking_type === "CALL_NOW") {
        delete payload.scheduled_date;
        delete payload.scheduled_time;
      }

      if (!payload.worker_type) {
        delete payload.worker_type;
      }

      console.log("Submitting Payload:", payload);

      const response = await createBooking(payload);

      console.log("Booking Response:", response);

      // If backend doesn't return assigned_worker,
      // use the selected worker from the form.
      setResult({
        ...response,
        assigned_worker:
          response.assigned_worker || formData.worker_type  || "Not Assigned",
      });
    } catch (err: any) {
      console.error(err);

      if (err.response?.data?.detail) {
        setError(JSON.stringify(err.response.data.detail));
      } else {
        setError("Booking failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    updateField,

    analysis,
    analyze,
    analyzing,

    result,
    submit,
    loading,

    error,
  };
};