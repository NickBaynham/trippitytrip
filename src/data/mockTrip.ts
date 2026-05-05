import { Trip } from "../types/trip";

export const mockTrip: Trip = {
  id: "trip-ire-sco-2026",
  name: "Ireland & Scotland Expedition",
  startDate: "2026-06-10",
  endDate: "2026-06-24",
  currentDayIndex: 4, // Assuming today is the 5th day, in Edinburgh
  days: [
    { date: "2026-06-10", city: "Dublin", status: "Completed" },
    { date: "2026-06-11", city: "Dublin", status: "Completed" },
    { date: "2026-06-12", city: "Galway", status: "Completed" },
    { date: "2026-06-13", city: "Edinburgh", status: "Completed" },
    { 
      date: "2026-06-14", 
      city: "Edinburgh", 
      status: "On Track", 
      weatherNotes: "Rain expected after 2 PM. High 15°C.", 
      riskNotes: "Tight station transfer for the afternoon train."
    },
    { date: "2026-06-15", city: "Inverness", status: "Pending" },
  ],
  itinerary: [
    {
      id: "it-1",
      time: "09:00 AM",
      title: "Breakfast at The Edinburgh Larder",
      type: "restaurant",
      location: "Blackfriars Street",
      status: "completed",
    },
    {
      id: "it-2",
      time: "10:30 AM",
      title: "Walk to Waverley Station",
      type: "walking",
      location: "Edinburgh Waverley",
      status: "in_progress",
    },
    {
      id: "it-3",
      time: "10:50 AM",
      title: "Train to Inverness",
      type: "train",
      location: "Platform 3",
      status: "alert",
      documents: ["doc-train-1"],
    },
    {
      id: "it-4",
      time: "02:30 PM",
      title: "Arrive in Inverness",
      type: "train",
      location: "Inverness Station",
      status: "pending",
    },
    {
      id: "it-5",
      time: "03:00 PM",
      title: "Check into Glen Mhor Hotel",
      type: "hotel",
      location: "Ness Bank",
      status: "pending",
      documents: ["doc-hotel-2"],
    }
  ],
  documents: [
    {
      id: "doc-train-1",
      title: "ScotRail Ticket: EDI to INV",
      type: "ticket",
      tags: ["train", "transit", "critical"],
    },
    {
      id: "doc-passport",
      title: "US Passport Copy",
      type: "passport",
      tags: ["identity", "emergency"],
    },
    {
      id: "doc-hotel-2",
      title: "Glen Mhor Hotel Booking",
      type: "booking",
      tags: ["hotel", "inverness"],
    }
  ],
  alerts: [
    {
      id: "alert-1",
      type: "departure",
      message: "Leave for Waverley Station in 15 minutes. Don't forget your rain jacket.",
      time: "10:15 AM",
      isRead: false,
    },
    {
      id: "alert-2",
      type: "weather",
      message: "Heavy rain starting at 2 PM in Inverness. Umbrella needed upon arrival.",
      time: "08:00 AM",
      isRead: true,
    }
  ],
  places: [
    {
      id: "pl-1",
      name: "Edinburgh Waverley",
      description: "Main railway station serving Edinburgh.",
      type: "station"
    },
    {
      id: "pl-2",
      name: "St Giles' Cathedral",
      description: "Historic religious building on the Royal Mile.",
      type: "attraction"
    }
  ],
  packingList: [
    { id: "pack-1", name: "Rain Jacket", category: "Daypack", isPacked: true },
    { id: "pack-2", name: "Power Bank", category: "Daypack", isPacked: false },
    { id: "pack-3", name: "Passport", category: "Critical", isPacked: true },
    { id: "pack-4", name: "Train Tickets", category: "Critical", isPacked: false },
  ],
  journal: [
    {
      id: "j-1",
      date: "2026-06-13",
      content: "Today started at Edinburgh Castle under a gray sky. We walked the Royal Mile and had a great time."
    }
  ]
};
