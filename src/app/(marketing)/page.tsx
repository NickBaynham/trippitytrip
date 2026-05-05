import Link from "next/link";
import { ArrowRight, MapPin, Compass, Bell, Shield, BookOpen } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-6xl mx-auto px-4 py-20 md:py-32 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
          <span className="text-amber-600">TrippityTrip.</span><br />
          Your trip, less trippy.
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mb-10 leading-relaxed">
          Meet <strong className="text-slate-900">Trip Commander</strong> — an AI-powered travel command center that keeps your itinerary, tickets, maps, packing lists, emergency info, alerts, check-ins, and travel memories in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/app" className={buttonVariants({ size: "lg", className: "bg-teal-600 hover:bg-teal-700 text-lg px-8 py-6 rounded-full text-white" })}>
            Open Trip Commander <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <Link href="/features" className={buttonVariants({ size: "lg", variant: "outline", className: "text-lg px-8 py-6 rounded-full" })}>
            See How It Works
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="w-full bg-slate-100 py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Command your travel.</h2>
            <p className="text-lg text-slate-600">Ask what's next. Find your ticket. Get back to base. Replan when things go sideways.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<MapPin className="w-8 h-8 text-amber-500" />}
              title="Tactical Replanning"
              description="Missed a train? Too tired for the museum? Adjust your itinerary based on your current energy levels and location."
            />
            <FeatureCard 
              icon={<Bell className="w-8 h-8 text-teal-500" />}
              title="Field Alerts"
              description="Get fallback SMS alerts with departure reminders and checkout checklists when your data is low."
            />
            <FeatureCard 
              icon={<Compass className="w-8 h-8 text-indigo-500" />}
              title="AI Field Guide"
              description="Snap a photo to identify landmarks and get historical deep-dives right from where you stand."
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-rose-500" />}
              title="Emergency Return to Base"
              description="Immediate routing, contact info, and clear instructions for returning to your current lodging safely."
            />
            <FeatureCard 
              icon={<BookOpen className="w-8 h-8 text-blue-500" />}
              title="Intel Vault"
              description="Store and instantly access documents, booking links, tickets, and passport notes."
            />
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-semibold mb-2">And much more</h3>
              <p className="text-slate-600 mb-6">Check-ins, Soundtracks, Travel Logs...</p>
              <Link href="/features" className={buttonVariants({ variant: "link", className: "text-amber-600" })}>
                View all features &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      <div className="mb-6 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
