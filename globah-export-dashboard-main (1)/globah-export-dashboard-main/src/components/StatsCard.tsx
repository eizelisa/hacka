import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  color?: "blue" | "red" | "amber";
}

const StatsCard = ({ icon: Icon, label, value, color = "blue" }: StatsCardProps) => {
  const colorClasses = {
    blue: "text-primary bg-primary/10",
    red: "text-secondary bg-secondary/10",
    amber: "text-accent bg-accent/10",
  };

  return (
    <Card className="p-4 gradient-card border-border/50 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl ${colorClasses[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="text-xl font-bold text-foreground">{value}</span>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
