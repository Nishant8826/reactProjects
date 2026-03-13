"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Heart = ({ delay, left, size }: { delay: number; left: number; size: number }) => (
  <motion.div
    initial={{ y: "100vh", opacity: 0, scale: 0 }}
    animate={{ 
      y: "-10vh", 
      opacity: [0, 1, 1, 0],
      scale: [0.5, 1, 1.2, 1],
      rotate: [0, 45, -45, 0]
    }}
    transition={{ 
      duration: 10 + Math.random() * 10,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
    className="fixed text-red-400/30 pointer-events-none z-0"
    style={{ left: `${left}%`, fontSize: `${size}px` }}
  >
    ❤️
  </motion.div>
);

export const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; delay: number; left: number; size: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 20,
      left: Math.random() * 100,
      size: 10 + Math.random() * 30,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <>
      {hearts.map((heart) => (
        <Heart key={heart.id} {...heart} />
      ))}
    </>
  );
};
