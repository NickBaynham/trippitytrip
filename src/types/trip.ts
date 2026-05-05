export type RiskLevel = "low" | "medium" | "high";

export interface TripDay {
  date: string;
  city: string;
  status: string;
  weatherNotes?: string;
  riskNotes?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  type: "ticket" | "insurance" | "passport" | "booking" | "link";
  url?: string;
  tags: string[];
}

export interface Alert {
  id: string;
  type: "weather" | "departure" | "checkout" | "missing_doc" | "emergency";
  message: string;
  time: string;
  isRead: boolean;
}

export interface Place {
  id: string;
  name: string;
  description: string;
  lat?: number;
  lng?: number;
  type: "hotel" | "attraction" | "restaurant" | "station" | "airport";
}

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  type: "flight" | "train" | "ferry" | "hotel" | "restaurant" | "attraction" | "walking" | "free" | "task";
  location: string;
  status: "pending" | "completed" | "in_progress" | "alert";
  documents?: string[]; // IDs to documents
  placeId?: string;
}

export interface CheckIn {
  id: string;
  type: "location" | "mood" | "safety" | "note";
  message: string;
  time: string;
}

export interface PackingItem {
  id: string;
  name: string;
  category: string;
  isPacked: boolean;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  photos?: string[];
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  contextType?: "trip_data" | "live_lookup" | "suggestion" | "needs_confirmation";
}

export interface Trip {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  currentDayIndex: number;
  days: TripDay[];
  itinerary: ItineraryItem[];
  documents: DocumentItem[];
  alerts: Alert[];
  places: Place[];
  packingList: PackingItem[];
  journal: JournalEntry[];
}
