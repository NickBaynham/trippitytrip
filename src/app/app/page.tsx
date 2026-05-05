import { mockTrip } from "@/data/mockTrip";
import { CommandCard } from "@/components/CommandCard";
import { QuickActionButton } from "@/components/QuickActionButton";
import { MapPin, Clock, AlertTriangle, FileText, CloudRain, Navigation, MessageSquare, ShieldAlert, CheckCircle, Ticket, Map } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TodayDashboard() {
  const trip = mockTrip;
  const today = trip.days[trip.currentDayIndex];
  const activeAlerts = trip.alerts.filter(a => !a.isRead);

  return (
    <div className="space-y-4">
      {/* Header Info */}
      <div className="bg-amber-50 rounded-3xl p-5 border border-amber-100 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
          <MapPin className="w-48 h-48 -mr-10 -mt-10" />
        </div>
        <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200 mb-2">
          {trip.name}
        </Badge>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-1">{today.city}</h1>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <Clock className="w-4 h-4 text-amber-600" />
          <span>Status: <span className="text-teal-700">{today.status}</span></span>
        </div>
      </div>

      {/* Alerts */}
      {activeAlerts.length > 0 && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex gap-3 shadow-sm">
          <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0" />
          <div>
            <h4 className="font-semibold text-rose-900 text-sm">Active Alert</h4>
            <p className="text-rose-700 text-sm">{activeAlerts[0].message}</p>
          </div>
        </div>
      )}

      {/* Next Move */}
      <CommandCard title="Next Move" icon={<Navigation className="w-4 h-4 text-slate-500" />}>
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-bold text-lg text-slate-900">Train to Inverness</h4>
            <p className="text-slate-600 text-sm">Platform 3, Edinburgh Waverley</p>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-slate-900">10:50 AM</div>
            <Badge variant="destructive" className="mt-1">Leave in 15m</Badge>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
          <QuickActionButton href="/app/vault" icon={<Ticket className="w-4 h-4" />} label="Ticket" />
          <QuickActionButton href="/app/map" icon={<Map className="w-4 h-4" />} label="Map" />
        </div>
      </CommandCard>

      {/* Risk & Intel */}
      <div className="grid grid-cols-2 gap-4">
        <CommandCard title="Weather" icon={<CloudRain className="w-4 h-4 text-slate-500" />}>
          <p className="text-sm font-medium text-slate-700">{today.weatherNotes}</p>
        </CommandCard>
        <CommandCard title="Critical" icon={<FileText className="w-4 h-4 text-slate-500" />}>
          <ul className="text-sm text-slate-700 space-y-1">
            <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-teal-500" /> Passport</li>
            <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-teal-500" /> Train Ticket</li>
          </ul>
        </CommandCard>
      </div>

      {/* Quick Actions Grid */}
      <div className="pt-2">
        <h3 className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-3 px-1">Tactical Operations</h3>
        <div className="grid grid-cols-4 gap-2">
          <QuickActionButton href="/app/ask" icon={<MessageSquare className="w-5 h-5 text-indigo-600" />} label="Ask AI" className="bg-indigo-50 border-indigo-100" />
          <QuickActionButton href="/app/checkins" icon={<MapPin className="w-5 h-5 text-teal-600" />} label="Check In" className="bg-teal-50 border-teal-100" />
          <QuickActionButton href="/app/plan" icon={<Clock className="w-5 h-5 text-amber-600" />} label="Replan" className="bg-amber-50 border-amber-100" />
          <QuickActionButton href="/app/help" icon={<ShieldAlert className="w-5 h-5 text-rose-600" />} label="Help Now" className="bg-rose-50 border-rose-100 text-rose-700" />
        </div>
      </div>
    </div>
  );
}
