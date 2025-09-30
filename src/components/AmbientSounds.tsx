import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";

export function AmbientSounds() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element for ocean sounds
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = volume;
    
    // You can add actual ocean sound files here
    // For now, we'll simulate with a data URL for gentle waves
    const generateOceanSound = () => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(80, audioContext.currentTime);
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      
      return { oscillator, gainNode, audioContext };
    };

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleSound = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Note: In a real implementation, you'd load actual ocean sound files
      // For demo purposes, we'll just toggle the state
      console.log("🌊 Ocean sounds would play here");
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button
        variant={isPlaying ? "aquamarine" : "seashell"}
        size="icon"
        onClick={toggleSound}
        className="rounded-full shadow-bubble hover:shadow-wave animate-gentle-wave"
        title={isPlaying ? "Mute ocean sounds" : "Play ocean sounds"}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </Button>
      
      {/* Sound visualization */}
      {isPlaying && (
        <div className="absolute -top-2 -left-2 -right-2 -bottom-2 pointer-events-none">
          <div className="w-full h-full rounded-full border-2 border-aquamarine-300/30 animate-ping"></div>
          <div className="absolute top-1 left-1 right-1 bottom-1 rounded-full border border-aquamarine-400/40 animate-ping" style={{ animationDelay: '0.5s' }}></div>
        </div>
      )}
    </div>
  );
}