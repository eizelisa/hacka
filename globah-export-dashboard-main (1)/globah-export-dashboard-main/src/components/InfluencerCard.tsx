import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface InfluencerCardProps {
  name: string;
  country: string;
  niche: string;
  followers: string;
  image: string;
}

const InfluencerCard = ({ name, country, niche, followers, image }: InfluencerCardProps) => {
  return (
    <Card className="min-w-[280px] p-4 border-border/50 hover:shadow-lg transition-all duration-300">
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-3">
          <span className="text-3xl">{image}</span>
        </div>
        <h4 className="font-bold text-foreground text-lg">{name}</h4>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
          <MapPin className="h-3 w-3" />
          <span>{country}</span>
        </div>
        <p className="text-sm text-primary font-medium mb-1">{niche}</p>
        <p className="text-xs text-muted-foreground mb-3">{followers} followers</p>
        <Button size="sm" variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
          Send Sample
        </Button>
      </div>
    </Card>
  );
};

export default InfluencerCard;
