import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ImageOff } from 'lucide-react';
import { StoryEvent } from '../types';

interface LoveStoryProps {
  story: StoryEvent[];
}

const LoveStoryItem: React.FC<{ item: StoryEvent; index: number }> = ({ item, index }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <motion.div 
            className="break-inside-avoid relative mb-1 group overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-10%" }}
        >
            {/* Image Container */}
            <div className="relative w-full bg-gray-200">
                {!isLoaded && !hasError && (
                     <div className="absolute inset-0 bg-gray-200 animate-pulse min-h-[200px]" />
                )}
                
                {hasError ? (
                    <div className="w-full h-[300px] bg-gray-100 flex flex-col items-center justify-center text-gray-400">
                        <ImageOff size={48} className="mb-2 opacity-50" />
                        <span className="text-xs font-serif italic">Ảnh không hiển thị</span>
                    </div>
                ) : (
                    <img 
                        src={item.image} 
                        alt={item.title}
                        className={`w-full h-auto block object-cover transition-all duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'} group-hover:scale-105`}
                        loading="lazy"
                        onLoad={() => setIsLoaded(true)}
                        onError={() => {
                            setHasError(true);
                            setIsLoaded(true);
                        }}
                    />
                )}
                
                {/* Overlay Text - Seamless integration without card box */}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent pt-20 flex flex-col justify-end text-left">
                    <span className="text-wedding-gold text-[10px] font-bold uppercase tracking-widest mb-1 opacity-90 drop-shadow-sm">
                        {item.date}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white mb-1 leading-tight drop-shadow-md">
                        {item.title}
                    </h3>
                    <p className="text-xs text-gray-100 font-sans leading-relaxed line-clamp-3 opacity-90 drop-shadow-sm">
                        {item.description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

const LoveStory: React.FC<LoveStoryProps> = ({ story }) => {
  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="flex flex-col items-center mb-10 text-center px-4">
        <Heart className="text-wedding-red mb-3 animate-pulse" size={28} />
        <h2 className="text-3xl md:text-5xl font-script text-wedding-gold font-bold">Câu Chuyện Tình Yêu</h2>
        <div className="w-24 h-1 bg-wedding-red mt-3 rounded-full opacity-50"></div>
        <p className="mt-4 text-gray-500 font-serif italic max-w-md text-sm">
            "Mỗi khoảnh khắc bên nhau đều là một trang tuyệt đẹp trong cuốn sách cuộc đời."
        </p>
      </div>

      {/* Seamless Masonry Layout */}
      <div className="columns-2 gap-1 px-1 mx-auto max-w-6xl">
        {story.map((item, index) => (
            <LoveStoryItem key={index} item={item} index={index} />
        ))}
      </div>
    </div>
  );
};

export default LoveStory;
