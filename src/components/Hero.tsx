"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  "/products/VID-20260508-WA0045.mp4",
  "/products/VID-20260508-WA0046.mp4",
  "/products/VID-20260508-WA0047.mp4",
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Videos Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <video
              src={videos[currentIndex]}
              autoPlay
              muted={isMuted}
              playsInline
              onEnded={handleNext}
              className="w-full h-full object-cover opacity-60"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Overlay gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
      </div>

      {/* Video Controls */}
      <div className="absolute bottom-10 right-10 z-20 flex items-center gap-4">
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md rounded-full p-1 border border-white/10">
          <button onClick={handlePrev} className="p-2 text-white hover:text-champagne transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-1 px-2">
            {videos.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? "bg-champagne" : "bg-white/30"}`} 
              />
            ))}
          </div>
          <button onClick={handleNext} className="p-2 text-white hover:text-champagne transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-white hover:text-champagne transition-colors"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mt-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="text-champagne font-medium tracking-[0.2em] uppercase text-sm mb-6 block drop-shadow-md">
            Premium Hair Care
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8 drop-shadow-lg">
            Confidence <br className="hidden md:block" /> Reclaimed
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed drop-shadow-md">
            Experience the ultimate transformation with our professional-grade hair building fibers and luxury styling collection.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
