import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">About TrippityTrip</h1>
      
      <div className="prose prose-lg prose-slate max-w-none">
        <p className="lead text-xl text-slate-600">
          Travel plans break. Static itineraries are not enough when you're actually on the ground.
        </p>
        
        <h2 className="text-2xl font-semibold mt-10 mb-4">Why Trip Commander?</h2>
        <p>
          We built <strong>Trip Commander</strong> because a spreadsheet doesn't help you when it's raining, you're lost, and you have 3% battery left. You need a <em>command center</em> that understands the context of the trip you are actually on.
        </p>
        
        <p>
          Trip Commander is mobile-first because that's where you need it. It utilizes SMS alerts because sometimes you don't have good enough data to load a complex app, but a text message will still get through. And it uses AI that is <strong>grounded</strong> in your actual trip data—it won't hallucinate a hotel booking; it knows exactly where you are supposed to be.
        </p>
        
        <h2 className="text-2xl font-semibold mt-10 mb-4">The Philosophy</h2>
        <ul className="list-disc pl-6 space-y-2 mb-8">
          <li><strong>Tactical over Theoretical:</strong> It's great to have a dream itinerary, but what is the <em>next move</em> right now?</li>
          <li><strong>Low Cognitive Load:</strong> When you are tired, wet, or jetlagged, buttons need to be big, and answers need to be clear.</li>
          <li><strong>Safety and Fallbacks:</strong> Emergency contacts, "Back to Base" buttons, and offline-capable checklists.</li>
        </ul>

        <div className="mt-12 p-8 bg-amber-50 rounded-3xl border border-amber-100 text-center">
          <h3 className="text-xl font-semibold mb-4 text-amber-900">Ready to see it in action?</h3>
          <Link href="/app" className={buttonVariants({ size: "lg", className: "bg-amber-600 hover:bg-amber-700 rounded-full text-white" })}>
            Try the Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
