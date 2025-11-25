import React, { useState, useRef, useEffect } from 'react';
import { Music, VolumeX, Gift, MessageSquareHeart, CalendarCheck, Share2, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingActionsProps {
  musicUrl: string;
  startPlaying?: boolean;
  onOpenGift: () => void;
  onOpenWishes: () => void;
  onOpenRSVP: () => void;
}

const FloatingActions: React.FC<FloatingActionsProps> = ({ 
  musicUrl, 
  startPlaying, 
  onOpenGift, 
  onOpenWishes,
  onOpenRSVP
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(musicUrl);
    audio.loop = true;
    audioRef.current = audio;

    audio.addEventListener('error', (e) => {
        console.warn("Audio playback error", e);
        setIsPlaying(false);
    });

    if (startPlaying) {
        audio.play().then(() => setIsPlaying(true)).catch(() => console.log("Auto-play blocked"));
    }

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [musicUrl, startPlaying]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleShare = async () => {
    const shareData = {
        title: 'Thành Đạt & Thanh Trúc - Wedding Invitation',
        text: 'Mời bạn cùng chung vui với chúng mình trong ngày trọng đại!',
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
             await navigator.clipboard.writeText(window.location.href);
             alert('Đã sao chép liên kết thiệp cưới!');
        }
    } catch (err) {
        console.error('Error sharing:', err);
    }
  };

  const actions = [
    { label: "Chia sẻ", icon: Share2, onClick: handleShare, color: "bg-blue-500" },
    { label: "Lời chúc", icon: MessageSquareHeart, onClick: onOpenWishes, color: "bg-purple-500" },
    { label: "Mừng cưới", icon: Gift, onClick: onOpenGift, color: "bg-pink-500" },
    { label: "Tham dự", icon: CalendarCheck, onClick: onOpenRSVP, color: "bg-wedding-gold" },
  ];

  return (
    <>
        {/* Top Left Transparent Music Toggle */}
        <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            onClick={toggleMusic}
            className={`fixed top-4 left-4 z-50 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all border border-white/30 backdrop-blur-sm ${isPlaying ? 'bg-transparent animate-spin-slow' : 'bg-transparent opacity-70'}`}
        >
            {isPlaying ? <Music size={20} /> : <VolumeX size={20} />}
        </motion.button>

        {/* Bottom Right Floating Menu */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
            <AnimatePresence>
                {isOpen && (
                    <div className="flex flex-col items-end gap-3 mb-2">
                        {actions.map((action, index) => (
                            <motion.div
                                key={action.label}
                                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="flex items-center gap-3"
                            >
                                <span className="text-xs font-bold bg-white/90 backdrop-blur px-2 py-1 rounded-md shadow-sm text-gray-700 whitespace-nowrap">
                                    {action.label}
                                </span>
                                <button
                                    onClick={() => {
                                        action.onClick();
                                    }}
                                    className={`w-10 h-10 rounded-full shadow-lg flex items-center justify-center text-white ${action.color} hover:brightness-110 active:scale-95 transition-all`}
                                >
                                    <action.icon size={18} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>

            {/* Main Toggle Button */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-colors relative z-50 ${isOpen ? 'bg-gray-800' : 'bg-wedding-red'}`}
            >
                <motion.div
                    initial={false}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
                </motion.div>
            </motion.button>
        </div>
    </>
  );
};

export default FloatingActions;