import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroOverlayProps {
  onComplete: () => void;
}

const IntroOverlay: React.FC<IntroOverlayProps> = ({ onComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleOpen = () => {
    setIsOpen(true);
    // Reduced delay for snappier experience (1.5s -> 1.0s)
    setTimeout(() => {
        setIsVisible(false);
        onComplete();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center overflow-hidden touch-none">
          {/* Left Cloud/Curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '-100%' : 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }} // Faster duration
            className="absolute left-0 top-0 w-1/2 h-full bg-blue-100 flex items-center justify-end border-r border-white/50"
            style={{ 
                borderTopRightRadius: '50% 20%', 
                borderBottomRightRadius: '50% 20%',
                background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)'
            }}
          />

          {/* Right Cloud/Curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '100%' : 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }} // Faster duration
            className="absolute right-0 top-0 w-1/2 h-full bg-blue-100 flex items-center justify-start border-l border-white/50"
            style={{ 
                borderTopLeftRadius: '50% 20%', 
                borderBottomLeftRadius: '50% 20%',
                background: 'linear-gradient(225deg, #fdfbfb 0%, #ebedee 100%)'
            }}
          />

          {/* Center Content */}
          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: isOpen ? 1.5 : 1, opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.6 }}
            className="absolute z-10 flex flex-col items-center justify-center gap-6 cursor-pointer"
            onClick={handleOpen}
          >
            <div className="relative group">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-wedding-red blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                
                {/* Circle Container - Red BG with White Border as requested */}
                <div className="relative w-36 h-36 border-[6px] border-white rounded-full flex items-center justify-center bg-wedding-red shadow-2xl z-10 animate-pulse ring-4 ring-wedding-red/10">
                    <span className="text-white font-serif text-6xl font-bold select-none pb-2">囍</span>
                </div>
            </div>

            <p className="font-serif text-gray-600 tracking-[0.2em] text-sm uppercase bg-white/90 px-6 py-2 rounded-full shadow-sm animate-bounce border border-white/50 backdrop-blur-sm">
              Chạm để mở thiệp
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default IntroOverlay;