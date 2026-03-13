"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const elements = ["❤️", "💖", "✨", "🌸", "💕", "💘"];

const FloatingElement = ({ delay, left, size, element }: { delay: number; left: number; size: number; element: string }) => (
  <motion.div
    initial={{ y: "110vh", opacity: 0, scale: 0 }}
    animate={{ 
      y: "-10vh", 
      opacity: [0, 1, 1, 0],
      scale: [0.5, 1, 1.2, 1],
      rotate: [0, 90, -90, 0]
    }}
    transition={{ 
      duration: 12 + Math.random() * 8,
      repeat: Infinity,
      delay,
      ease: "linear"
    }}
    className="fixed pointer-events-none z-0 select-none"
    style={{ left: `${left}%`, fontSize: `${size}px`, filter: "drop-shadow(0 0 5px rgba(255,182,193,0.5))" }}
  >
    {element}
  </motion.div>
);

export const FloatingHearts = () => {
  const [items, setItems] = useState<{ id: number; delay: number; left: number; size: number; element: string }[]>([]);

  useEffect(() => {
    const newItems = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 20,
      left: Math.random() * 100,
      size: 15 + Math.random() * 35,
      element: elements[Math.floor(Math.random() * elements.length)],
    }));
    setItems(newItems);
  }, []);

  return (
    <>
      {items.map((item) => (
        <FloatingElement key={item.id} {...item} />
      ))}
    </>
  );
};
