import { mockTrip } from "@/data/mockTrip";
import { CommandCard } from "@/components/CommandCard";
import { MapPin, Clock, Train, Bed, Utensils, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function MissionCalendar() {
  const items = mockTrip.itinerary;

  const getIcon = (type: string) => {
    switch (type) {
      case "train": return <Train className="w-5 h-5" />;
      case "hotel": return <Bed className="w-5 h-5" />;
      case "restaurant": return <Utensils className="w-5 h-5" />;
      default: return <MapPin className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-slate-400";
      case "in_progress": return "text-teal-600 font-medium";
      case "alert": return "text-rose-600 font-bold";
      default: return "text-slate-700";
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Mission Calendar</h2>

      <div className="relative border-l-2 border-slate-200 ml-4 pl-6 space-y-8">
        {items.map((item) => (
          <div key={item.id} className="relative">
            {/* Timeline Dot */}
            <div className={`absolute -left-[33px] w-4 h-4 rounded-full border-2 border-white ${item.status === 'completed' ? 'bg-slate-300' : item.status === 'alert' ? 'bg-rose-500' : 'bg-amber-500'}`} />
            
            <CommandCard title={item.time} icon={<Clock className="w-4 h-4 text-slate-400" />}>
              <div className="flex gap-4">
                <div className={`mt-1 ${getStatusColor(item.status)}`}>
                  {getIcon(item.type)}
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${getStatusColor(item.status)}`}>{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.location}</p>
                  
                  {item.status === "alert" && (
                    <Badge variant="destructive" className="mt-2 text-[10px]">Action Required</Badge>
                  )}
                  {item.documents && item.documents.length > 0 && (
                    <Badge variant="outline" className="mt-2 text-[10px] ml-2">Ticket Attached</Badge>
                  )}
                </div>
              </div>
            </CommandCard>
          </div>
        ))}
      </div>
    </div>
  );
}
