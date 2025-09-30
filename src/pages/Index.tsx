import { FloatChatNavigation } from "@/components/FloatChatNavigation";
import { FloatChatHero } from "@/components/FloatChatHero";
import { UnifiedDashboard } from "@/components/UnifiedDashboard";
import { ArgoDashboard } from "@/components/ArgoDashboard";
import { FloatChatOnboarding } from "@/components/FloatChatOnboarding";
import { AmbientSounds } from "@/components/AmbientSounds";
import { FloatingOceanFacts } from "@/components/FloatingOceanFacts";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen relative text-white">
      {/* Fixed Navigation */}
      <FloatChatNavigation />
      
      {/* Hero Section */}
      <FloatChatHero />
      
      {/* Unified Dashboard and Chat */}
      <UnifiedDashboard />
      
      {/* ARGO Dashboard */}
      <ArgoDashboard />
      
      {/* Floating & Ambient Elements */}
      <FloatChatOnboarding />
      <AmbientSounds />
      <FloatingOceanFacts />
      <Footer />
    </div>
  );
};

export default Index;
