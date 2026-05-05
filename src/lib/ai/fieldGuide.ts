export type FieldGuideResult = {
  likelyName: string;
  confidence: "High" | "Medium" | "Low";
  knownFromLocation: string;
  quickContext: string;
  whatToNotice: string[];
};

export async function interpretPhoto(photoDataUrl: string, lat?: number, lng?: number): Promise<FieldGuideResult> {
  // TODO: Send photo and location to a vision model (e.g. GPT-4o) for landmark identification
  console.log("Interpreting photo at location:", { lat, lng });

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        likelyName: "St Giles' Cathedral",
        confidence: "High",
        knownFromLocation: "You are near the Royal Mile in Edinburgh.",
        quickContext: "This is one of Edinburgh's most important historic religious buildings.",
        whatToNotice: [
          "crown spire",
          "stone tracery",
          "location on the Royal Mile",
          "connections to Scottish religious history"
        ]
      });
    }, 1200);
  });
}
