import React from 'react';
import { motion } from 'framer-motion';
import { GlassWater, Heart } from 'lucide-react';
import { TimelineItem } from '../types';

interface WeddingTimelineProps {
  schedule: TimelineItem[];
}

const WeddingTimeline: React.FC<WeddingTimelineProps> = ({ schedule }) => {
  // Ensure we typically have 2 items: Ceremony and Reception
  return (
    <div className="w-full max-w-2xl mx-auto px-4 mt-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 relative">
            
            {/* Connector Line (Mobile: Vertical, Desktop: Horizontal) */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-amber-200 -translate-x-1/2 md:w-full md:h-0.5 md:left-0 md:top-1/2 md:bg-amber-200 hidden md:block" />
            <div className="absolute left-1/2 top-10 bottom-10 w-0.5 bg-gradient-to-b from-transparent via-amber-300 to-transparent -translate-x-1/2 md:hidden" />

            {schedule.map((item, index) => {
                const Icon = item.icon === 'ring' ? Heart : GlassWater;
                return (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        className="relative z-10 flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-xl border border-amber-100 w-full md:w-64"
                    >
                        {/* Icon */}
                        <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-amber-600 mb-4 shadow-sm">
                            <Icon size={32} />
                        </div>
                        
                        {/* Time */}
                        <div className="bg-slate-800 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-3 shadow-md">
                            {item.time}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-serif font-bold text-slate-800 uppercase tracking-wide">
                            {item.title}
                        </h3>
                    </motion.div>
                );
            })}
        </div>
    </div>
  );
};

export default WeddingTimeline;