import { Waves, Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-black/60 backdrop-blur-xl border-t border-white/10">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3 text-white/80">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 ocean-gradient rounded-full flex items-center justify-center shadow-bubble">
            <Waves className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-display text-xl text-white">AquaLens</p>
            <p className="text-sm text-white/70">Ocean data, beautifully explored.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-white font-semibold mb-3">Explore</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#chat" className="hover:text-white/100">Chat</a></li>
              <li><a href="#dashboard" className="hover:text-white/100">Dashboard</a></li>
              <li><a href="#explorer" className="hover:text-white/100">Data Explorer</a></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Company</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white/100">About</a></li>
              <li><a href="#contact" className="hover:text-white/100">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="flex md:justify-end items-start gap-3">
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-current" aria-label="GitHub">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-current" aria-label="Twitter">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-xs text-white/60 py-4">
        © {new Date().getFullYear()} AquaLens. Ocean video by creators on Pexels/Pixabay.
      </div>
    </footer>
  );
}


