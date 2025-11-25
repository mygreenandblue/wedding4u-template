import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FallingFlowers = () => {
  const [flowers, setFlowers] = useState<number[]>([]);

  useEffect(() => {
    // Generate a fixed number of petals
    const petalCount = 20;
    const newFlowers = Array.from({ length: petalCount }).map((_, i) => i);
    setFlowers(newFlowers);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {flowers.map((i) => {
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 10;
        const randomDuration = 10 + Math.random() * 10;
        const randomSize = 10 + Math.random() * 15;

        return (
          <motion.div
            key={i}
            initial={{ y: -50, x: `${randomLeft}vw`, opacity: 0, rotate: 0 }}
            animate={{
              y: '100vh',
              opacity: [0, 1, 1, 0],
              rotate: 360,
              x: [`${randomLeft}vw`, `${randomLeft + (Math.random() * 10 - 5)}vw`, `${randomLeft}vw`]
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: randomDelay,
              ease: "linear"
            }}
            style={{
              position: 'absolute',
              width: randomSize,
              height: randomSize,
            }}
          >
            {/* Sakura Petal SVG */}
            <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M15 0C15 0 16.5 9 24 12C31.5 15 19.5 19.5 15 30C10.5 19.5 -1.5 15 6 12C13.5 9 15 0 15 0Z" 
                fill="#FFC0CB" 
                fillOpacity="0.6"
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FallingFlowers;