import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, BarChart3, Waves, Fish, Menu, X, HelpCircle, BookOpen } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export function FloatChatNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigationItems = [
    { icon: MessageCircle, label: "Chat", href: "#chat", emoji: "🐚", route: "/" },
    { icon: BarChart3, label: "Dashboard", href: "#dashboard", emoji: "🌊", route: "/" },
    { icon: Waves, label: "Data Explorer", href: "#explorer", emoji: "🐠", route: "/" },
    { icon: Fish, label: "Marine Life", href: "#marine", emoji: "🐙", route: "/marine-life" },
    { icon: BookOpen, label: "Research", href: "#research", emoji: "🔬", route: "/research" },
  ];

  const handleNavigation = (item: any) => {
    if (item.route && item.route !== location.pathname) {
      navigate(item.route);
    } else if (item.href) {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-current ${
        isScrolled
          ? "bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-deep"
          : "bg-transparent backdrop-blur-0"
      }`}
    >
      {/* Underwater current effect */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-aquamarine-300/30 to-transparent animate-current"></div>
      
      <div className="container mx-auto px-4 h-16 flex items-center justify-between relative">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 ocean-gradient rounded-full flex items-center justify-center animate-gentle-wave shadow-bubble">
            <Waves className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-primary">AquaLens</h1>
            <p className="text-xs text-muted-foreground">🌊 Ocean Data Explorer</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navigationItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 transition-bubble group relative text-xs xl:text-sm px-2 xl:px-3"
              onClick={() => handleNavigation(item)}
            >
              <div className="flex items-center gap-1 xl:gap-2">
                <span className="text-xs xl:text-sm group-hover:animate-gentle-wave">{item.emoji}</span>
                <item.icon className="w-3 h-3 xl:w-4 xl:h-4" />
                <span className="hidden xl:inline">{item.label}</span>
              </div>
            </Button>
          ))}
          <Button variant="seashell" size="sm" className="animate-aqua-glow text-xs xl:text-sm px-2 xl:px-3">
            <span className="mr-1 xl:mr-2">🆘</span>
            <HelpCircle className="w-3 h-3 xl:w-4 xl:h-4" />
            <span className="hidden xl:inline">Help</span>
          </Button>
        </div>

        {/* Tablet Navigation */}
        <div className="hidden md:flex lg:hidden items-center space-x-1">
          {navigationItems.slice(0, 3).map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 transition-bubble group relative text-xs px-2"
              onClick={() => handleNavigation(item)}
            >
              <div className="flex items-center gap-1">
                <span className="text-xs group-hover:animate-gentle-wave">{item.emoji}</span>
                <item.icon className="w-3 h-3" />
              </div>
            </Button>
          ))}
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 text-xs px-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="w-3 h-3" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-black/50 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navigationItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10"
                onClick={() => handleNavigation(item)}
              >
                <span className="mr-2">{item.emoji}</span>
                <item.icon className="w-4 h-4 mr-2" />
                {item.label}
              </Button>
            ))}
            <Button variant="wave" size="sm" className="w-full justify-start">
              <span className="mr-2">🆘</span>
              <HelpCircle className="w-4 h-4 mr-2" />
              Help
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}