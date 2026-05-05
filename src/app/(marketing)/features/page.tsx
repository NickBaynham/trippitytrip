import { Check } from "lucide-react";

export default function FeaturesPage() {
  const features = [
    { title: "Today Dashboard", desc: "Your daily mission control. Next move, leave-by times, and weather risks at a glance." },
    { title: "Mission Calendar", desc: "A clear day-by-day timeline of your flights, trains, hotels, and attractions." },
    { title: "Ask Trip Commander", desc: "Chat interface to ask 'What's next?', 'Where is my ticket?', or 'Make today easier'." },
    { title: "Intel Vault", desc: "Store and link your documents, booking links, tickets, and passport notes." },
    { title: "Field Alerts", desc: "Upcoming SMS alerts for morning briefs, checkout reminders, and weather warnings." },
    { title: "Check-ins", desc: "Quickly log 'I'm Here', 'Need Food', or 'Return to Base' for tactical AI suggestions." },
    { title: "Back to Base & Help Now", desc: "Extremely clear, low-noise emergency mode. Local numbers and route back to your hotel." },
    { title: "Field Guide", desc: "Upload a photo to scan the scene and ask what you're looking at with historical context." },
    { title: "Soundtrack", desc: "Location and mood-based playlist generation for train rides or pub nights." },
    { title: "Travel Log", desc: "Daily journal entries with AI-generated recaps from your check-ins and photos." },
    { title: "Packing Lists", desc: "Daypack, movement day, and checkout lists so you never leave a charger behind." },
    { title: "Tactical Replanning", desc: "Adjust the plan on the fly if things go sideways or energy runs low." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Features</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">Everything you need to execute your trip flawlessly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-600" /> {f.title}
            </h3>
            <p className="text-slate-600 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
