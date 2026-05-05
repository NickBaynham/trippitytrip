import { AssistantMessage } from "../../types/trip";

export async function askTripCommander(prompt: string, tripId: string): Promise<AssistantMessage> {
  // TODO: Replace with real OpenAI call with access to the user's trip context
  console.log(`Asking AI about trip ${tripId}: ${prompt}`);
  
  // Mock logic
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: `msg-${Date.now()}`,
        role: "assistant",
        content: `(Mock response to: "${prompt}") Known from your trip data: You are currently scheduled to be in Edinburgh, heading to Inverness on the 10:50 AM train. Keep an eye on the weather, as it may rain later.`,
        contextType: "trip_data"
      });
    }, 800);
  });
}
