import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText: string;
  onAction: () => void;
  color?: "blue" | "red" | "amber";
}

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  buttonText,
  onAction,
  color = "blue",
}: FeatureCardProps) => {
  const colorClasses = {
    blue: "from-primary/20 to-primary/5",
    red: "from-secondary/20 to-secondary/5",
    amber: "from-accent/20 to-accent/5",
  };

  return (
    <Card className="p-6 border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className={`bg-gradient-to-br ${colorClasses[color]} p-4 rounded-2xl mb-4 w-fit`}>
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{description}</p>
      <Button onClick={onAction} className="w-full bg-primary hover:bg-primary/90">
        {buttonText}
      </Button>
    </Card>
  );
};

export default FeatureCard;
