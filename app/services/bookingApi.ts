import api from "@/lib/axios";
import {
  BookingRequest,
  AnalysisResponse,
  BookingResponse,
} from "../types/booking";

export const analyzeBooking = async (
  payload: BookingRequest
): Promise<AnalysisResponse> => {
  const response = await api.post("/api/v1/analyze", payload);
  return response.data;
};

export const createBooking = async (
  payload: BookingRequest
): Promise<BookingResponse> => {
  const response = await api.post("/api/v1/bookings", payload);
  return response.data;
};