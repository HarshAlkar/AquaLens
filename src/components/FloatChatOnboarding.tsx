import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X, ArrowRight, ArrowLeft, Lightbulb, Heart, Sparkles } from "lucide-react";

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  tip: string;
  icon: any;
  position: { top?: string; bottom?: string; left?: string; right?: string };
}

export function FloatChatOnboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const onboardingSteps: OnboardingStep[] = [
    {
      id: 1,
      title: "Welcome to AquaLens! 🌊",
      description: "Your friendly AI companion for exploring ocean science. I'm here to make ocean data fun and accessible for everyone!",
      tip: "You can ask me anything about ocean temperatures, marine life, currents, or any ocean science topic.",
      icon: Heart,
      position: { top: "50%", left: "50%" }
    },
    {
      id: 2,
      title: "Start Chatting",
      description: "Click here to begin your ocean exploration journey. Ask questions, discover insights, and learn fascinating ocean facts!",
      tip: "Try asking: 'What's the current ocean temperature?' or 'Tell me about marine biodiversity'",
      icon: Sparkles,
      position: { bottom: "20%", left: "50%" }
    },
    {
      id: 3,
      title: "Explore the Dashboard",
      description: "Check out real-time ocean data with beautiful visualizations. Perfect for researchers, students, and ocean enthusiasts!",
      tip: "You can filter data by region, time period, and data type for detailed analysis.",
      icon: Lightbulb,
      position: { top: "30%", right: "20%" }
    },
    {
      id: 4,
      title: "Earn Explorer Badges! 🏆",
      description: "Ask great questions and discover interesting insights to earn ocean explorer badges and unlock special features.",
      tip: "Curious questions about ocean mysteries often lead to the most exciting discoveries!",
      icon: Sparkles,
      position: { top: "60%", left: "30%" }
    }
  ];

  useEffect(() => {
    // Show onboarding after a brief delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsVisible(false);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const step = onboardingSteps[currentStep];

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in-up" />
      
      {/* Onboarding Card */}
      <Card 
        className="fixed z-50 w-80 shadow-deep border-2 border-primary/20 animate-fade-in-up transition-all duration-500"
        style={{
          top: step.position.top,
          bottom: step.position.bottom,
          left: step.position.left,
          right: step.position.right,
          transform: "translate(-50%, -50%)"
        }}
      >
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 ocean-gradient rounded-full flex items-center justify-center animate-wave">
                <step.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-primary">{step.title}</h3>
                <p className="text-xs text-muted-foreground">
                  Step {currentStep + 1} of {onboardingSteps.length}
                </p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleSkip}
              className="hover:bg-destructive/10 hover:text-destructive transition-bubble"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="mb-6">
            <p className="text-foreground mb-4 leading-relaxed">
              {step.description}
            </p>
            <div className="bg-seafoam-50 border border-seafoam-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-seafoam-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-seafoam-700">
                  <strong>Tip:</strong> {step.tip}
                </p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex gap-1">
              {onboardingSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    index <= currentStep ? 'ocean-gradient' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="transition-bubble"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSkip}
                className="transition-bubble"
              >
                Skip Tour
              </Button>
              <Button
                variant="ocean"
                size="sm"
                onClick={handleNext}
                className="transition-bubble"
              >
                {currentStep === onboardingSteps.length - 1 ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Let's Explore!
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fun Facts Floating Around */}
      <div className="fixed inset-0 z-40 pointer-events-none">
        <div className="absolute top-20 left-10 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-coral-200 animate-bubble">
          <p className="text-sm text-coral-600">🐋 Did you know? Blue whales can communicate across 1000+ miles!</p>
        </div>
        <div className="absolute bottom-32 right-16 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-ocean-200 animate-bubble" style={{ animationDelay: '2s' }}>
          <p className="text-sm text-ocean-600">🌊 The ocean contains 99% of Earth's living space!</p>
        </div>
        <div className="absolute top-1/3 right-8 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-seafoam-200 animate-bubble" style={{ animationDelay: '4s' }}>
          <p className="text-sm text-seafoam-600">🐠 We've explored less than 5% of our oceans!</p>
        </div>
      </div>
    </>
  );
}