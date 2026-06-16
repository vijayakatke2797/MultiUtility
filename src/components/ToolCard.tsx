import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface ToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  color: string;
  comingSoon?: boolean;
}

export function ToolCard({ title, description, icon: Icon, to, color, comingSoon }: ToolCardProps) {
  return (
    <Link to={to} className="tool-card group block relative">
      {comingSoon && (
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
          Soon
        </span>
      )}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
        style={{ backgroundColor: `hsl(var(${color}) / 0.12)` }}
      >
        <Icon
          className="h-6 w-6"
          style={{ color: `hsl(var(${color}))` }}
        />
      </div>
      <h3 className="font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </Link>
  );
}
