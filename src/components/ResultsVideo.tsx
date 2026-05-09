"use client";

import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function ResultsVideo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  return (
    <section id="results" className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Real Transformations</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Witness the immediate impact. Watch how our advanced formula restores fullness and confidence in seconds.
          </p>
        </div>

        <div 
          className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 group cursor-pointer shadow-2xl bg-black"
          onClick={togglePlay}
        >
          {/* We use one of the local videos as the transformation video */}
          <video
            ref={videoRef}
            src="/products/VID-20260508-WA0046.mp4"
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          />
          
          {/* Play/Pause Overlay */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isPlaying ? 'bg-black/0 opacity-0 group-hover:opacity-100 group-hover:bg-black/20' : 'bg-black/40 opacity-100'}`}>
            <div className="w-20 h-20 bg-champagne/90 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(197,160,89,0.4)] backdrop-blur-sm transform transition-transform group-hover:scale-110">
              {isPlaying ? (
                <Pause className="w-8 h-8 text-black ml-0" />
              ) : (
                <Play className="w-8 h-8 text-black ml-2" />
              )}
            </div>
          </div>

          {/* Mute Control */}
          <button 
            onClick={toggleMute}
            className="absolute bottom-6 right-6 p-3 bg-black/60 backdrop-blur-md rounded-full text-white hover:text-champagne transition-colors border border-white/10 z-20"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          

        </div>
      </div>
    </section>
  );
}
