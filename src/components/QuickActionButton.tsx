import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuickActionButtonProps {
  icon: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "outline" | "destructive" | "secondary" | "ghost" | "link";
  className?: string;
}

export function QuickActionButton({ icon, label, href, onClick, variant = "outline", className }: QuickActionButtonProps) {
  const content = (
    <>
      <div className="mb-1">{icon}</div>
      <span className="text-[10px] font-medium leading-tight">{label}</span>
    </>
  );

  const baseClasses = "flex flex-col items-center justify-center h-auto py-3 px-1 rounded-xl w-full " + (className || "");

  if (href) {
    return (
      <Link href={href} className={cn(buttonVariants({ variant }), baseClasses)}>
        {content}
      </Link>
    );
  }

  return (
    <Button variant={variant} onClick={onClick} className={baseClasses}>
      {content}
    </Button>
  );
}
