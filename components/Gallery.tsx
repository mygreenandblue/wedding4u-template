import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, ZoomIn } from 'lucide-react';

interface GalleryProps {
  images: string[];
}

interface GalleryRowProps {
  images: string[];
  startIndex: number;
}

// Enhanced Image Component with Loading State
const GalleryImage = ({ src, onClick, delay }: { src: string, onClick: () => void, delay: number }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      className="relative w-full h-full overflow-hidden cursor-pointer group bg-gray-100"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }} // Custom easing
      viewport={{ once: true, margin: "-10%" }}
      onClick={onClick}
    >
      {/* Loading Skeleton */}
      <div 
        className={`absolute inset-0 bg-gray-200 z-10 transition-opacity duration-500 ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100 animate-pulse'}`} 
      />

      {/* Image with Blur-Up Effect */}
      <img
        src={src}
        alt="Wedding Gallery"
        className={`w-full h-full object-cover transition-all duration-1000 ease-out will-change-transform group-hover:scale-105 
          ${isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-lg scale-110'}`}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
      />

      {/* Premium Hover Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 ease-in-out" />
      
      {/* Icon Reveal */}
       <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100">
         <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 shadow-xl">
             <ZoomIn className="text-white drop-shadow-sm" size={24} />
         </div>
       </div>
    </motion.div>
  );
};

// Component to render a single row of images
const GalleryRow: React.FC<GalleryRowProps & { onOpen: (index: number) => void }> = ({ images, startIndex, onOpen }) => {
    return (
        <div className="flex w-full gap-1 mb-1">
            {images.map((src, i) => (
                <div key={startIndex + i} style={{ flex: 1, height: '240px' }} className="relative min-w-[30%]">
                    <GalleryImage src={src} delay={i * 0.1} onClick={() => onOpen(startIndex + i)} />
                </div>
            ))}
        </div>
    );
};

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Randomize rows on mount (stable across re-renders thanks to useMemo)
  const rows = useMemo(() => {
    // Limit to 15 images maximum as requested
    const limitedImages = images.slice(0, 15);
    
    const result: string[][] = [];
    let currentIndex = 0;

    // Deterministic pattern for "Justified Layout" feel
    const pattern = [2, 1, 3, 2, 3, 1]; 

    while (currentIndex < limitedImages.length) {
        let chunkSize = pattern[result.length % pattern.length];
        const remaining = limitedImages.length - currentIndex;

        if (chunkSize > remaining) chunkSize = remaining;
        // Avoid single items in last row if possible, unless it's designed
        if (chunkSize === 0) break;

        result.push(limitedImages.slice(currentIndex, currentIndex + chunkSize));
        currentIndex += chunkSize;
    }
    return result;
  }, [images]);

  const flatImages = useMemo(() => images.slice(0, 15), [images]);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % flatImages.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + flatImages.length) % flatImages.length);
    }
  };

  return (
    <div className="w-full">
        <div className="flex flex-col items-center mb-10 text-center px-4">
            <ImageIcon className="text-wedding-red mb-3 opacity-80" size={28} />
            <h2 className="text-3xl font-script text-wedding-gold font-bold">Album Hình Cưới</h2>
            <div className="w-16 h-0.5 bg-wedding-red mt-3 rounded-full opacity-50"></div>
        </div>

        {/* Justified Block Layout */}
        <div className="w-full px-1">
            {rows.map((rowImages, rowIndex) => {
                const startIndex = rows.slice(0, rowIndex).reduce((acc, row) => acc + row.length, 0);
                return (
                    <GalleryRow 
                        key={rowIndex} 
                        images={rowImages} 
                        startIndex={startIndex} 
                        onOpen={openLightbox} 
                    />
                );
            })}
        </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-0 touch-none backdrop-blur-md"
            onClick={closeLightbox}
          >
            <button 
                className="absolute top-6 right-6 text-white/70 hover:text-white z-[110] p-3 bg-white/10 rounded-full backdrop-blur-md transition-all hover:bg-white/20"
                onClick={closeLightbox}
            >
              <X size={24} />
            </button>

            <button 
                className="absolute left-4 text-white/70 hover:bg-white/10 hover:text-white p-4 rounded-full transition-all z-[110]"
                onClick={prevImage}
            >
              <ChevronLeft size={36} />
            </button>

            <button 
                className="absolute right-4 text-white/70 hover:bg-white/10 hover:text-white p-4 rounded-full transition-all z-[110]"
                onClick={nextImage}
            >
              <ChevronRight size={36} />
            </button>

            <div className="w-full h-full flex items-center justify-center p-4 md:p-10 pointer-events-none">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={selectedIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        src={flatImages[selectedIndex]}
                        alt="Full view"
                        className="max-h-full max-w-full object-contain rounded-lg shadow-2xl pointer-events-auto"
                        onClick={(e) => e.stopPropagation()} 
                    />
                </AnimatePresence>
            </div>
             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/90 font-sans text-xs tracking-[0.2em] bg-white/10 px-6 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-lg">
                {selectedIndex + 1} / {flatImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;