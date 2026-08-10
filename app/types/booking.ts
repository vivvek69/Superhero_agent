export interface BookingRequest {
  task_name: string;
  description: string;
  duration: number;
  booking_type: "CALL_NOW" | "SCHEDULE_LATER";
  scheduled_date?: string;
  scheduled_time?: string;
  worker_type?: string;
}

export interface AnalysisResponse {
  worker_type_suggestions: string[];
  confidence: number;
}

export interface BookingResponse {
  booking_id: string;
  status: string;
  assigned_worker: string;
}