import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, BarChart3, Sparkles, ArrowDown } from "lucide-react";
import BackgroundVideo from "@/components/BackgroundVideo";

export function FloatChatHero() {
  const [currentFact, setCurrentFact] = useState(0);

  const oceanFacts = [
    "🌊 The ocean covers 71% of Earth's surface",
    "🐋 Whales can communicate across thousands of miles",
    "🌡️ Ocean temperatures affect global weather patterns",
    "🐠 Marine biodiversity supports all life on Earth",
    "🌀 Ocean currents transport heat around the globe",
    "🦈 Sharks have existed for over 400 million years",
    "🌊 The Mariana Trench is deeper than Mount Everest is tall",
    "🐙 Octopuses have three hearts and blue blood"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFact((prev) => (prev + 1) % oceanFacts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center pt-16">
      {/* Ocean Video Background */}
      <BackgroundVideo
        sources={[
          { src: "/ocean1.mp4", type: "video/mp4" }
        ]}
        overlayClassName="from-black/20 via-black/10 to-black/30"
      />
      {/* Subtle floating elements over video */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gentle floating elements */}
        <div className="absolute w-8 h-8 text-white/20 animate-bubble-dance top-20 left-10" style={{ animationDelay: '0s' }}>
          🐚
        </div>
        <div className="absolute w-6 h-6 text-white/20 animate-bubble-dance top-32 right-20" style={{ animationDelay: '3s' }}>
          🌊
        </div>
        <div className="absolute w-10 h-10 text-white/20 animate-bubble-dance bottom-32 left-1/4" style={{ animationDelay: '6s' }}>
          🐠
        </div>
        <div className="absolute w-7 h-7 text-white/20 animate-bubble-dance top-1/2 right-1/4" style={{ animationDelay: '9s' }}>
          ⭐
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          {/* Main Headline */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
              <span className="block text-3xl md:text-4xl font-bold text-white/90 mb-2">
                EXPLORE THE
              </span>
              <span className="block coral-gradient gradient-text animate-glow text-6xl md:text-8xl font-black">
                OCEAN'S SECRETS
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white font-bold mb-8 leading-relaxed drop-shadow-lg max-w-4xl mx-auto">
              Meet <span className="text-yellow-300 font-black">AquaLens</span>—your friendly AI guide to understanding ocean science. 
              Discover marine data, ask questions, and explore the wonders beneath the waves.
            </p>
          </div>

          {/* Rotating Ocean Facts */}
          <div className="mb-12 h-20 flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-md rounded-full px-6 py-4 border-2 border-white/30 shadow-2xl max-w-2xl mx-auto">
              <p className="text-white font-bold text-lg md:text-xl transition-all duration-500 drop-shadow-lg text-center">
                {oceanFacts[currentFact]}
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-16">
            <Button 
              variant="coral" 
              size="lg" 
              className="text-lg md:text-xl font-bold px-8 md:px-10 py-4 md:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              onClick={() => scrollToSection('#chat')}
            >
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6 mr-2" />
              START CHATTING
            </Button>
            <Button 
              variant="bubble" 
              size="lg" 
              className="text-lg md:text-xl font-bold px-8 md:px-10 py-4 md:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              onClick={() => scrollToSection('#explorer')}
            >
              <BarChart3 className="w-5 h-5 md:w-6 md:h-6 mr-2" />
              EXPLORE DATA
            </Button>
            <Button 
              variant="wave" 
              size="lg" 
              className="text-lg md:text-xl font-bold px-8 md:px-10 py-4 md:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              onClick={() => scrollToSection('#explorer')}
            >
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 mr-2" />
              TAKE TOUR
            </Button>
          </div>

          {/* Features Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-white/30 hover:bg-white/25 transition-all duration-300 hover:scale-105 shadow-2xl">
              <MessageCircle className="w-12 h-12 md:w-16 md:h-16 text-yellow-300 mb-4 md:mb-6 mx-auto drop-shadow-lg" />
              <h3 className="text-xl md:text-2xl font-black text-white mb-3 md:mb-4 drop-shadow-lg">AI CHAT ASSISTANT</h3>
              <p className="text-white font-bold text-base md:text-lg">Ask questions about ocean data and get instant, friendly answers</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-white/30 hover:bg-white/25 transition-all duration-300 hover:scale-105 shadow-2xl">
              <BarChart3 className="w-12 h-12 md:w-16 md:h-16 text-cyan-300 mb-4 md:mb-6 mx-auto drop-shadow-lg" />
              <h3 className="text-xl md:text-2xl font-black text-white mb-3 md:mb-4 drop-shadow-lg">INTERACTIVE DASHBOARD</h3>
              <p className="text-white font-bold text-base md:text-lg">Visualize ocean data with beautiful, easy-to-understand charts</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-white/30 hover:bg-white/25 transition-all duration-300 hover:scale-105 shadow-2xl">
              <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-pink-300 mb-4 md:mb-6 mx-auto drop-shadow-lg" />
              <h3 className="text-xl md:text-2xl font-black text-white mb-3 md:mb-4 drop-shadow-lg">EDUCATIONAL INSIGHTS</h3>
              <p className="text-white font-bold text-base md:text-lg">Learn fascinating facts and discover ocean science made simple</p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce cursor-pointer" onClick={() => scrollToSection('#chat')}>
            <div className="bg-white/20 backdrop-blur-md rounded-full p-3 md:p-4 border-2 border-white/30 shadow-2xl">
              <ArrowDown className="w-6 h-6 md:w-8 md:h-8 text-white mx-auto drop-shadow-lg" />
            </div>
            <p className="text-white font-bold mt-2 text-base md:text-lg drop-shadow-lg">SCROLL TO EXPLORE</p>
          </div>
        </div>
      </div>
    </section>
  );
}