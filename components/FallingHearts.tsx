import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FallingHearts = () => {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    // Generate a fixed number of hearts
    const count = 15;
    const newHearts = Array.from({ length: count }).map((_, i) => i);
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {hearts.map((i) => {
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 10;
        const randomDuration = 8 + Math.random() * 5;
        const randomSize = 15 + Math.random() * 20;

        return (
          <motion.div
            key={i}
            initial={{ y: -50, x: `${randomLeft}vw`, opacity: 0, rotate: 0 }}
            animate={{
              y: '100vh',
              opacity: [0, 1, 1, 0],
              rotate: [0, 45, -45, 0],
              x: [`${randomLeft}vw`, `${randomLeft + (Math.random() * 20 - 10)}vw`, `${randomLeft}vw`]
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
             <Heart fill="#ef4444" className="text-red-500 opacity-60" width="100%" height="100%" />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FallingHearts;