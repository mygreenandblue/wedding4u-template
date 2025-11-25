import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroOverlayProps {
  onComplete: () => void;
}

const IntroOverlay: React.FC<IntroOverlayProps> = ({ onComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleStart = () => {
    setIsOpen(true);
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
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute left-0 top-0 w-1/2 h-full flex items-center justify-end border-r border-white/50 z-0"
            style={{ 
                borderTopRightRadius: '50% 20%', 
                borderBottomRightRadius: '50% 20%',
                background: 'linear-gradient(135deg, #f9fafb 0%, #ffffff 100%)'
            }}
          />

          {/* Right Cloud/Curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '100%' : 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute right-0 top-0 w-1/2 h-full flex items-center justify-start border-l border-white/50 z-0"
            style={{ 
                borderTopLeftRadius: '50% 20%', 
                borderBottomLeftRadius: '50% 20%',
                background: 'linear-gradient(225deg, #f9fafb 0%, #ffffff 100%)'
            }}
          />

          {/* Center Content */}
          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: isOpen ? 1.5 : 1, opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.6 }}
            className="absolute z-10 flex flex-col items-center justify-center gap-6"
          >
                <div 
                    className="relative group cursor-pointer"
                    onClick={handleStart}
                >
                    {/* Outer Glow */}
                    <div className="absolute inset-0 bg-red-600 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                    
                    {/* Circle Container */}
                    <div className="relative w-36 h-36 border-[6px] border-white rounded-full flex items-center justify-center bg-red-600 shadow-2xl z-10 animate-pulse ring-4 ring-red-600/10">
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