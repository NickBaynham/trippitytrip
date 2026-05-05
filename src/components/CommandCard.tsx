import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CommandCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  headerAction?: React.ReactNode;
}

export function CommandCard({ title, icon, children, className, headerAction }: CommandCardProps) {
  return (
    <Card className={cn("overflow-hidden border-slate-200 shadow-sm rounded-2xl", className)}>
      <div className="bg-slate-100/50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-semibold text-sm text-slate-700 flex items-center gap-2 uppercase tracking-wider">
          {icon}
          {title}
        </h3>
        {headerAction}
      </div>
      <div className="p-4">
        {children}
      </div>
    </Card>
  );
}
