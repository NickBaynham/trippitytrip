"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Map, MessageSquare, Briefcase, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app", icon: Compass, label: "Today" },
  { href: "/app/plan", icon: Map, label: "Plan" },
  { href: "/app/ask", icon: MessageSquare, label: "Ask" },
  { href: "/app/vault", icon: Briefcase, label: "Vault" },
  { href: "/app/alerts", icon: Bell, label: "Alerts" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50 pb-20 selection:bg-teal-200 font-sans text-slate-800">
      <main className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-hidden flex flex-col">
        {/* Subtle texture overlay for that map/paper feel */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />
        
        <div className="flex-1 overflow-y-auto relative z-10 p-4 pb-24">
          {children}
        </div>

        {/* Mobile Navigation */}
        <nav className="absolute bottom-0 w-full bg-white/90 backdrop-blur-lg border-t border-slate-200 z-50">
          <ul className="flex items-center justify-around h-16 px-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/app" && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <li key={item.href} className="flex-1">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex flex-col items-center justify-center h-full gap-1 text-xs font-medium transition-colors",
                      isActive ? "text-teal-700" : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    <Icon className={cn("w-5 h-5", isActive && "fill-teal-100/50")} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </main>
    </div>
  );
}
