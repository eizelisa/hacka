import { useState } from "react";
import Logo from "@/components/Logo";
import StatsCard from "@/components/StatsCard";
import FeatureCard from "@/components/FeatureCard";
import InfluencerCard from "@/components/InfluencerCard";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Eye, Users, Sparkles, UserPlus, Video, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  const handleContentMagician = () => {
    setIsUploading(true);
    toast({
      title: "🎬 Content Magician Activated!",
      description: "Upload your product photo to generate a TikTok-ready script...",
    });
    setTimeout(() => setIsUploading(false), 2000);
  };

  const handleLiveStream = () => {
    toast({
      title: "📡 Live Stream Mode",
      description: "Real-time Malay to English translation ready!",
    });
  };

  const influencers = [
    { name: "Sarah Chen", country: "UK", niche: "Foodie", followers: "245K", image: "👩‍🍳" },
    { name: "Mike Johnson", country: "USA", niche: "Eco Life", followers: "180K", image: "🌱" },
    { name: "Yuki Tanaka", country: "Japan", niche: "Travel", followers: "320K", image: "✈️" },
    { name: "Emma Wilson", country: "Australia", niche: "Wellness", followers: "195K", image: "🧘‍♀️" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40 backdrop-blur-sm bg-card/95">
        <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
          <Logo />
          <Button size="icon" variant="ghost" className="rounded-full">
            <span className="text-xl">🔔</span>
          </Button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6 space-y-8">
        {/* Hero Section */}
        <section className="space-y-4">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-6 text-primary-foreground shadow-lg">
            <h1 className="text-2xl font-bold mb-2">Hello, Bossku! 👋</h1>
            <p className="text-lg opacity-90">Ready to go Global?</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <StatsCard icon={Eye} label="Total Views" value="1.2k" color="blue" />
            <StatsCard icon={Users} label="Potential Buyers" value="50" color="red" />
          </div>
        </section>

        {/* Content Magician */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            AI Marketing Tools
          </h2>
          <FeatureCard
            icon={Upload}
            title="Content Magician 🎬"
            description="Upload your product photo and instantly get a TikTok-ready script. We translate your Sabah Malay into global English!"
            buttonText="Create Marketing Video"
            onAction={handleContentMagician}
            color="blue"
          />
        </section>

        {/* Influencer Match */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-secondary" />
            Global Creators
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {influencers.map((influencer) => (
              <InfluencerCard key={influencer.name} {...influencer} />
            ))}
          </div>
        </section>

        {/* Live Stream Assistant */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Video className="h-5 w-5 text-accent" />
            Go Live, Go Global
          </h2>
          <FeatureCard
            icon={Video}
            title="Live Stream Assistant 📡"
            description="Start your live stream with real-time translation. Speak in Malay, your audience hears English!"
            buttonText="Start Live Mode"
            onAction={handleLiveStream}
            color="amber"
          />
        </section>

        {/* From Kampong to the World */}
        <section className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6 text-center border border-accent/20">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            🌏 Our Mission
          </p>
          <h3 className="text-2xl font-bold text-foreground">
            From Kampong to the World
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Bringing Sabah's finest products to global customers, one post at a time.
          </p>
        </section>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;
