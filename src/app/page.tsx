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
  const noButtonRef = useRef<HTMLButtonElement>(null);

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
    if (typeof window === "undefined") return;

    const btnWidth = noButtonRef.current?.offsetWidth || 100;
    const btnHeight = noButtonRef.current?.offsetHeight || 50;

    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;
    
    const newX = Math.max(20, Math.random() * maxX);
    const newY = Math.max(20, Math.random() * maxY);
    
    setNoButtonPos({ x: newX, y: newY });
    setNoCount((prev) => prev + 1);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffafbd] via-[#ffcad4] to-[#ffc3a0] p-4 sm:p-8">
      <FloatingHearts />
      
      {/* Background Audio */}
      <audio 
        ref={audioRef}
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
      />

      <motion.button
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 p-3 bg-white/30 backdrop-blur-xl rounded-full text-white hover:bg-white/40 transition-all shadow-xl border border-white/40 group"
      >
        {isPlaying ? (
          <Volume2 size={24} className="group-hover:scale-110 transition-transform" />
        ) : (
          <VolumeX size={24} className="group-hover:scale-110 transition-transform" />
        )}
      </motion.button>

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="z-10 text-center space-y-6 sm:space-y-10 max-w-2xl px-4"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
                filter: ["drop-shadow(0 0 0px #ff4b6b)", "drop-shadow(0 0 20px #ff4b6b)", "drop-shadow(0 0 0px #ff4b6b)"]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="flex justify-center"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32">
                <Heart className="text-red-500 fill-red-500 w-full h-full" size={undefined} />
              </div>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] leading-[1.1] tracking-tight">
              {Array.from("Will you be my girlfriend?").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, type: "spring", stiffness: 100 }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pt-6 relative min-h-[140px] sm:min-h-[100px]">
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(239, 68, 68, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
                className="order-1 sm:order-none w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-2xl text-2xl sm:text-3xl font-bold shadow-2xl transition-all flex items-center justify-center gap-3 border-b-4 border-red-700"
              >
                Yes! 💖
                <motion.span
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  ✨
                </motion.span>
              </motion.button>

              <motion.button
                ref={noButtonRef}
                style={{
                  position: noCount > 0 ? "fixed" : "relative",
                  left: noCount > 0 ? noButtonPos.x : "auto",
                  top: noCount > 0 ? noButtonPos.y : "auto",
                  zIndex: 40,
                }}
                layout
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="w-full sm:w-auto px-8 py-4 bg-white/20 backdrop-blur-lg text-white rounded-2xl text-xl font-bold shadow-lg hover:bg-white/30 transition-all border border-white/40"
              >
                {noCount === 0 ? "No 😢" : playfulMessages[noCount % playfulMessages.length]}
              </motion.button>
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              className="text-white/70 font-medium text-sm sm:text-base italic"
            >
              Choose wisely... 😉
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, y: 100, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
            className="z-10 text-center space-y-8 sm:space-y-12 max-w-xl px-4"
          >
            <motion.div
              animate={{ 
                y: [0, -30, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="flex justify-center items-end gap-2 sm:gap-6"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16">
                <Heart className="text-pink-400 fill-pink-400 opacity-60 w-full h-full" size={undefined} />
              </div>
              <div className="w-24 h-24 sm:w-32 sm:h-32">
                <Heart className="text-red-500 fill-red-500 w-full h-full" size={undefined} />
              </div>
              <div className="w-12 h-12 sm:w-16 sm:h-16">
                <Heart className="text-pink-400 fill-pink-400 opacity-60 w-full h-full" size={undefined} />
              </div>
            </motion.div>

            <div className="space-y-6">
              <h2 className="text-6xl sm:text-8xl font-black text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] bg-clip-text">
                Yayyy! 🎉
              </h2>
              <p className="text-2xl sm:text-4xl font-bold text-white leading-relaxed">
                You just made me the happiest person in the world! ❤️
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="p-8 sm:p-12 bg-white/10 backdrop-blur-2xl rounded-[2.5rem] border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
            >
              <p className="text-xl sm:text-2xl text-white font-semibold leading-relaxed">
                I promise to love you, cherish you, and make you smile every single day. <br className="hidden sm:block" />
                Let's start our beautiful journey together! ✨
              </p>
            </motion.div>
            
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="pt-4"
            >
              <Heart className="mx-auto text-white/40" size={40} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Ornaments */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-400/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-400/20 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-t from-transparent via-white/5 to-transparent" />
      </div>
    </main>
  );
}
