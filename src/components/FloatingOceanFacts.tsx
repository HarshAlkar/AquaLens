import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Lightbulb, RefreshCw } from "lucide-react";

interface OceanFact {
  emoji: string;
  fact: string;
  category: "marine-life" | "temperature" | "currents" | "mysteries" | "conservation";
}

export function FloatingOceanFacts() {
  const [currentFact, setCurrentFact] = useState<OceanFact | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const oceanFacts: OceanFact[] = [
    {
      emoji: "🐋",
      fact: "Blue whales have hearts as large as small cars and can be heard communicating across 1,000+ miles!",
      category: "marine-life"
    },
    {
      emoji: "🌊",
      fact: "The ocean contains 99% of all living space on Earth, yet we've explored less than 5% of it.",
      category: "mysteries"
    },
    {
      emoji: "🌡️",
      fact: "Ocean temperatures can range from -2°C in polar regions to over 30°C in tropical shallows.",
      category: "temperature"
    },
    {
      emoji: "🌀",
      fact: "The Gulf Stream moves 30 times more water than all the world's rivers combined!",
      category: "currents"
    },
    {
      emoji: "🐠",
      fact: "Scientists discover about 18,000 new marine species every year. Imagine what else is out there!",
      category: "marine-life"
    },
    {
      emoji: "🌍",
      fact: "The ocean produces over 50% of the world's oxygen. Every second breath you take comes from the sea!",
      category: "conservation"
    },
    {
      emoji: "⭐",
      fact: "Some deep-sea creatures create their own light through bioluminescence - living stars in the dark!",
      category: "mysteries"
    },
    {
      emoji: "🌊",
      fact: "Ocean waves can travel thousands of miles without losing much energy - nature's perfect delivery system!",
      category: "currents"
    }
  ];

  const showRandomFact = () => {
    const randomFact = oceanFacts[Math.floor(Math.random() * oceanFacts.length)];
    setCurrentFact(randomFact);
    setIsVisible(true);
    
    // Auto-hide after 12 seconds
    setTimeout(() => {
      setIsVisible(false);
    }, 12000);
  };

  useEffect(() => {
    // Show first fact after 5 seconds
    const initialTimer = setTimeout(showRandomFact, 5000);
    
    // Then show facts every 30 seconds
    const interval = setInterval(showRandomFact, 30000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!isVisible || !currentFact) return null;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "marine-life": return "aquamarine";
      case "temperature": return "coral";
      case "currents": return "teal";
      case "mysteries": return "depth";
      case "conservation": return "sandy";
      default: return "ocean";
    }
  };

  return (
    <div className="fixed bottom-24 left-6 z-30 animate-drift-in">
      <Card className="max-w-sm shadow-bubble border-2 border-primary/10 pearl-gradient backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${getCategoryColor(currentFact.category)}-gradient shadow-gentle animate-gentle-wave`}>
                {currentFact.emoji}
              </div>
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-primary animate-gentle-wave" />
                <span className="text-xs font-medium text-primary">Ocean Wisdom</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive transition-bubble"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
          
          <p className="text-sm text-foreground leading-relaxed mb-4">
            {currentFact.fact}
          </p>
          
          <div className="flex items-center justify-between">
            <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(currentFact.category)}-gradient text-white`}>
              {currentFact.category.replace('-', ' ')}
            </span>
            <Button
              variant="seashell"
              size="sm"
              onClick={showRandomFact}
              className="text-xs"
            >
              <RefreshCw className="w-3 h-3" />
              More Facts
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}