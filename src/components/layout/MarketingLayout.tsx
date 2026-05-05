import Link from "next/link";
import { Compass } from "lucide-react";

export function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-800 font-sans selection:bg-amber-200">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-amber-700">
            <Compass className="w-6 h-6" />
            <span>TrippityTrip</span>
          </Link>
          <nav className="hidden md:flex gap-6 font-medium text-slate-600">
            <Link href="/about" className="hover:text-amber-700 transition-colors">About</Link>
            <Link href="/features" className="hover:text-amber-700 transition-colors">Features</Link>
            <Link href="/app" className="hover:text-amber-700 transition-colors">Trip Commander Demo</Link>
          </nav>
          <Link 
            href="/app" 
            className="md:hidden px-4 py-2 bg-amber-600 text-white rounded-full font-medium text-sm hover:bg-amber-700 transition-colors"
          >
            Open App
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <Compass className="w-6 h-6 text-amber-500" />
              <span>TrippityTrip</span>
            </Link>
            <p className="max-w-sm mb-6">Your trip, less trippy. Meet Trip Commander, the AI-powered mission control for the trip you're actually on.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/app" className="hover:text-amber-500 transition-colors">Demo App</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm">
          &copy; {new Date().getFullYear()} TrippityTrip Prototype. Not a real product.
        </div>
      </footer>
    </div>
  );
}
