"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Music, Music2, Volume2, VolumeX } from "lucide-react";
import { FloatingHearts } from "@/components/FloatingHearts";

const playfulMessages = [
  "Nice try 😜",
  "You can't say no!",
  "Only Yes is allowed 💕",
  "Too slow! 🏃‍♂️",
  "Rethink that... 😉",
  "Try again! ✨",
  "Error: No not found 🚫",
  "Love is mandatory! ❤️",
];

export default function ProposalPage() {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleYes = () => {
    setIsAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff4b6b", "#ffafbd", "#ffffff", "#e91e63"],
    });
    // Continuous confetti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff4b6b", "#e91e63"]
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff4b6b", "#e91e63"]
      });
    }, 250);
  };

  const moveNoButton = () => {
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 100;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    setNoButtonPos({ x: newX, y: newY });
    setNoCount((prev) => prev + 1);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffafbd] to-[#ffc3a0] p-4">
      <FloatingHearts />
      
      {/* Background Audio (Placeholder for romantic instrumental) */}
      <audio 
        ref={audioRef}
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
      />

      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all shadow-lg border border-white/30"
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="z-10 text-center space-y-8 max-w-lg"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex justify-center"
            >
              <Heart className="text-red-500 fill-red-500" size={120} />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg leading-tight">
              {Array.from("Will you be my girlfriend?").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-8 relative min-h-[100px]">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleYes}
                className="px-10 py-4 bg-red-500 hover:bg-red-600 text-white rounded-full text-2xl font-bold shadow-xl transition-colors flex items-center gap-2 group border-4 border-white"
              >
                Yes 💖
                <motion.span
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  ✨
                </motion.span>
              </motion.button>

              <motion.button
                style={{
                  position: noCount > 0 ? "fixed" : "relative",
                  left: noCount > 0 ? noButtonPos.x : "auto",
                  top: noCount > 0 ? noButtonPos.y : "auto",
                  zIndex: 40,
                }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="px-8 py-4 bg-gray-500/50 backdrop-blur-md text-white rounded-full text-xl font-medium shadow-lg hover:bg-gray-600/50 transition-all border-2 border-white/30"
              >
                {noCount === 0 ? "No 😢" : playfulMessages[noCount % playfulMessages.length]}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="z-10 text-center space-y-8"
          >
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotateY: [0, 360]
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="flex justify-center gap-4"
            >
              <Heart className="text-pink-500 fill-pink-500" size={80} />
              <Heart className="text-red-500 fill-red-500" size={100} />
              <Heart className="text-pink-500 fill-pink-500" size={80} />
            </motion.div>

            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-2xl">
                Yay! 💖
              </h2>
              <p className="text-2xl md:text-3xl font-medium text-white/90 drop-shadow-md">
                You just made me the happiest person ❤️
              </p>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="p-8 bg-white/20 backdrop-blur-xl rounded-3xl border-2 border-white/50 shadow-2xl inline-block"
            >
              <p className="text-xl text-white font-semibold">
                I can't wait to start this journey with you! ✨
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative ornaments */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300/30 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-300/20 blur-3xl rounded-full" />
      </div>
    </main>
  );
}
