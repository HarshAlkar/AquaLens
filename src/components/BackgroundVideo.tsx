import React from "react";

type BackgroundVideoProps = {
  sources: Array<{ src: string; type?: string }>;
  poster?: string;
  overlayClassName?: string;
  className?: string;
};

export function BackgroundVideo({ sources, poster, overlayClassName, className }: BackgroundVideoProps) {
  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden ${className ?? ""}`} aria-hidden>
      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        onLoadedData={(e) => {
          // Ensure video starts playing and loops
          const video = e.target as HTMLVideoElement;
          video.play().catch(() => {});
        }}
        onEnded={(e) => {
          // Force restart if loop fails
          const video = e.target as HTMLVideoElement;
          video.currentTime = 0;
          video.play().catch(() => {});
        }}
      >
        {sources.map((s, i) => (
          <source key={i} src={s.src} type={s.type} />
        ))}
      </video>
      <div className={`absolute inset-0 pointer-events-none bg-gradient-to-b from-black/10 via-black/5 to-black/20 ${overlayClassName ?? ""}`} />
    </div>
  );
}

export default BackgroundVideo;


