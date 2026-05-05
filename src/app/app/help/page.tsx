import { CommandCard } from "@/components/CommandCard";
import { Button } from "@/components/ui/button";
import { Phone, ShieldAlert, MapPin, CreditCard, FileText } from "lucide-react";

export default function HelpNow() {
  return (
    <div className="space-y-6">
      <div className="bg-rose-600 rounded-3xl p-6 text-white shadow-md">
        <h1 className="text-3xl font-extrabold mb-2 flex items-center gap-3">
          <ShieldAlert className="w-8 h-8" /> Emergency
        </h1>
        <p className="text-rose-100 mb-6">Immediate tactical assistance. Keep calm.</p>

        <Button variant="secondary" size="lg" className="w-full font-bold text-rose-700 hover:bg-white bg-white">
          <MapPin className="w-5 h-5 mr-2" /> Route Back to Base
        </Button>
      </div>

      <CommandCard title="Local Emergency (UK)" icon={<Phone className="w-4 h-4 text-rose-600" />}>
        <div className="text-center py-4">
          <div className="text-5xl font-black text-rose-600 tracking-widest">999</div>
          <p className="text-slate-500 mt-2 text-sm">Police, Fire, Ambulance</p>
        </div>
      </CommandCard>

      <div className="grid gap-4">
        <Button variant="outline" className="h-auto py-4 justify-start text-left border-slate-200">
          <FileText className="w-5 h-5 mr-4 text-slate-400" />
          <div>
            <div className="font-semibold text-slate-900">Lost Passport Checklist</div>
            <div className="text-xs text-slate-500">Steps to replace and report</div>
          </div>
        </Button>

        <Button variant="outline" className="h-auto py-4 justify-start text-left border-slate-200">
          <CreditCard className="w-5 h-5 mr-4 text-slate-400" />
          <div>
            <div className="font-semibold text-slate-900">Lost Wallet / Cards</div>
            <div className="text-xs text-slate-500">Freeze cards and access backup cash</div>
          </div>
        </Button>

        <Button variant="outline" className="h-auto py-4 justify-start text-left border-slate-200">
          <Phone className="w-5 h-5 mr-4 text-slate-400" />
          <div>
            <div className="font-semibold text-slate-900">Embassy Contacts</div>
            <div className="text-xs text-slate-500">US Consulate in Edinburgh</div>
          </div>
        </Button>
      </div>
    </div>
  );
}
