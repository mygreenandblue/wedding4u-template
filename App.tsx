import React, { useState, useEffect } from 'react';
import { MapPin, Heart, Calendar as CalendarIcon, Clock, Image as ImageIcon } from 'lucide-react';
import IntroOverlay from './components/IntroOverlay';
import FloatingActions from './components/FloatingActions';
import Countdown from './components/Countdown';
import Calendar from './components/Calendar';
import WeddingTimeline from './components/WeddingTimeline';
import Gallery from './components/Gallery';
import GiftModal from './components/GiftModal';
import WishesModal from './components/WishesModal';
import RSVPModal from './components/RSVPModal';
import { WEDDING_DATA } from './constants';
import { motion } from 'framer-motion';

const SectionTitle = ({ children, icon: Icon, className = "", light = false }: { children?: React.ReactNode, icon?: React.ElementType, className?: string, light?: boolean }) => (
  <div className={`flex flex-col items-center mb-6 text-center px-4 ${className}`}>
    {Icon && <Icon className={`${light ? 'text-amber-300' : 'text-amber-700'} mb-2`} size={24} />}
    <h2 className={`text-3xl md:text-4xl font-script ${light ? 'text-white' : 'text-amber-700'} font-bold`}>{children}</h2>
    <div className={`w-20 h-0.5 ${light ? 'bg-amber-300' : 'bg-amber-700'} mt-2 rounded-full opacity-60`}></div>
  </div>
);

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [activeGiftModal, setActiveGiftModal] = useState(false);
  const [activeWishesModal, setActiveWishesModal] = useState(false);
  const [activeRSVPModal, setActiveRSVPModal] = useState(false);

  const activeEvent = WEDDING_DATA.invitationType === 'groom' 
    ? WEDDING_DATA.groomEvent 
    : WEDDING_DATA.brideEvent;
    
  const activeEventTitle = WEDDING_DATA.invitationType === 'groom' 
    ? "Lễ Thành Hôn (Nhà Trai)" 
    : "Lễ Vu Quy (Nhà Gái)";

  // Anti-inspection
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) || (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center font-sans">
        
        {/* Mobile View Container */}
        <div className="relative w-full max-w-[480px] h-[100dvh] bg-white shadow-2xl overflow-hidden">
            
            <div 
                className={`absolute inset-0 w-full h-full overflow-x-hidden scroll-smooth ${introFinished ? 'overflow-y-auto' : 'overflow-hidden'}`}
                id="main-scroll-container"
            >
                {/* 1. Hero Section */}
                <header className="relative h-[100dvh] flex items-center justify-center overflow-hidden bg-black">
                    <motion.div
                        className="absolute inset-0 z-0"
                        initial={{ opacity: 0 }}
                        animate={introFinished ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5 }} // Faster transition
                    >
                         <motion.div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ 
                              backgroundImage: `url(https://tuart.net/wp-content/uploads/2023/06/354432963_658537296092208_5303673363126062752_n.jpg)` 
                            }}
                            animate={{ scale: [1, 1.05] }}
                            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                        />
                        <div className="absolute inset-0 bg-black/40" />
                    </motion.div>
                    
                    <div className="relative z-20 text-center text-white px-4 flex flex-col items-center w-full">
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={introFinished ? { y: 0, opacity: 1 } : {}}
                            transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
                            className="w-full"
                        >
                            <h3 className="text-sm font-serif uppercase tracking-[0.4em] mb-6 text-white/90 drop-shadow-md">Save the Date</h3>
                            
                            <div className="relative inline-block mb-8">
                                <h1 className="text-5xl md:text-6xl font-script leading-tight drop-shadow-xl relative z-10 text-white">
                                {WEDDING_DATA.groom.name} <br />
                                <span className="text-2xl font-serif italic text-white/80">&</span> <br />
                                {WEDDING_DATA.bride.name}
                                </h1>
                            </div>

                            <p className="text-lg font-serif mt-4 border-y border-white/40 py-2 px-10 inline-block tracking-widest backdrop-blur-md bg-white/5 rounded-lg shadow-lg">
                            {formatDate(activeEvent.date)}
                            </p>
                        </motion.div>
                    </div>

                    <div className="absolute bottom-12 z-20 w-full flex justify-center">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={introFinished ? { opacity: 0.8, y: [0, 10, 0] } : {}}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
                            className="flex flex-col items-center gap-2"
                        >
                            <span className="text-white text-[9px] uppercase tracking-[0.3em] font-light">Vuốt lên</span>
                            <div className="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
                        </motion.div>
                    </div>
                </header>

                {/* 2. Couple Info - Reduced Spacing */}
                <section className="py-8 max-w-7xl mx-auto bg-white relative overflow-hidden">
                    <SectionTitle icon={Heart}>Cô Dâu & Chú Rể</SectionTitle>
                    
                    <div className="flex flex-col gap-8 px-6 mt-2">
                        {/* Groom */}
                        <motion.div 
                            className="flex items-center gap-4"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                             <div className="w-[45%] aspect-[3/4] relative shadow-xl rounded-lg overflow-hidden">
                                <img 
                                    src={WEDDING_DATA.groom.image} 
                                    alt="Groom" 
                                    className="w-full h-full object-cover" 
                                />
                             </div>
                             <div className="w-[55%] pl-2">
                                <span className="text-amber-600 font-serif text-sm italic mb-1 block">Chú rể</span>
                                <h3 className="text-3xl font-script text-slate-800 mb-2">{WEDDING_DATA.groom.name}</h3>
                                <p className="font-serif text-slate-600 text-xs leading-relaxed">
                                    Con ông: <strong className="text-slate-900 block">{WEDDING_DATA.groom.father}</strong>
                                    Con bà: <strong className="text-slate-900 block">{WEDDING_DATA.groom.mother}</strong>
                                </p>
                             </div>
                        </motion.div>

                        {/* Bride */}
                        <motion.div 
                            className="flex flex-row-reverse items-center gap-4 text-right"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                             <div className="w-[45%] aspect-[3/4] relative shadow-xl rounded-lg overflow-hidden">
                                <img 
                                    src={WEDDING_DATA.bride.image} 
                                    alt="Bride" 
                                    className="w-full h-full object-cover" 
                                />
                             </div>
                             <div className="w-[55%] pr-2">
                                <span className="text-pink-600 font-serif text-sm italic mb-1 block">Cô dâu</span>
                                <h3 className="text-3xl font-script text-slate-800 mb-2">{WEDDING_DATA.bride.name}</h3>
                                <p className="font-serif text-slate-600 text-xs leading-relaxed">
                                    Con ông: <strong className="text-slate-900 block">{WEDDING_DATA.bride.father}</strong>
                                    Con bà: <strong className="text-slate-900 block">{WEDDING_DATA.bride.mother}</strong>
                                </p>
                             </div>
                        </motion.div>
                    </div>
                </section>

                {/* 3. Time & Location - Reduced Spacing */}
                <section className="py-8 px-4 bg-amber-50/50 relative">
                    <SectionTitle icon={MapPin}>Thời gian & Địa điểm</SectionTitle>

                    <div className="max-w-md mx-auto mt-2">
                        <motion.div 
                            className="bg-white rounded-xl shadow-2xl overflow-hidden border border-amber-100 relative"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            {/* Decorative Top Border */}
                            <div className="h-2 w-full bg-gradient-to-r from-amber-300 via-amber-500 to-amber-300"></div>

                            <div className="p-8 flex flex-col items-center gap-4 text-center relative z-10">
                                {/* Event Title */}
                                <h3 className="text-2xl font-serif font-bold text-slate-800 uppercase tracking-wide border-b border-amber-200 pb-3 w-full">
                                    {activeEventTitle}
                                </h3>
                                
                                {/* Date & Time */}
                                <div className="flex flex-col items-center gap-1 py-2">
                                    <div className="flex items-center gap-2 text-amber-700 font-bold text-3xl font-serif">
                                        <Clock size={24} />
                                        <span>{activeEvent.time}</span>
                                    </div>
                                    <p className="text-lg font-semibold text-slate-700">{formatDate(activeEvent.date)}</p>
                                    <p className="text-sm text-slate-500 italic font-serif">({activeEvent.lunarDate})</p>
                                </div>

                                {/* Location */}
                                <div className="w-full bg-slate-50 p-4 rounded-lg border border-slate-100">
                                    <p className="font-bold text-slate-900 text-lg mb-1">{activeEvent.location}</p>
                                    <p className="text-slate-600 text-sm leading-snug">{activeEvent.address}</p>
                                </div>
                                
                                <a 
                                    href={activeEvent.mapLink} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="mt-2 flex items-center justify-center gap-2 w-full py-3 bg-slate-800 text-white hover:bg-slate-900 rounded-lg text-sm font-bold uppercase tracking-wider transition-all shadow-lg active:scale-95"
                                >
                                    <MapPin size={16} /> Xem bản đồ
                                </a>
                            </div>
                            
                            {/* Watermark/Pattern */}
                            <div className="absolute -bottom-10 -right-10 text-amber-50 opacity-50 pointer-events-none">
                                <Heart size={150} fill="currentColor" />
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 4. Wedding Timeline - Reduced Spacing */}
                <section className="py-8 bg-white">
                    <SectionTitle icon={Clock}>Chương Trình</SectionTitle>
                    <WeddingTimeline schedule={WEDDING_DATA.weddingSchedule} />
                </section>

                {/* 5. Gallery - Reduced Spacing */}
                <section className="py-8 bg-slate-50">
                    <Gallery images={WEDDING_DATA.gallery} />
                </section>

                {/* 6. Calendar & Countdown - Footer Background */}
                <section className="relative py-16 min-h-[550px] flex flex-col items-center justify-end">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                         <div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ 
                              backgroundImage: `url(https://tuart.net/wp-content/uploads/2023/06/353405758_658537959425475_8205930407970763678_n.jpg)` 
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10 w-full px-4 flex flex-col items-center gap-8 pb-8">
                        <motion.div 
                            className="w-full text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <SectionTitle icon={Clock} light>Cùng đếm ngược</SectionTitle>
                            
                            <div className="text-white mt-2">
                                <Countdown targetDate={activeEvent.date} transparent />
                            </div>
                        </motion.div>
                        
                        <motion.div 
                            className="w-full max-w-sm"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/20">
                                <Calendar dateStr={activeEvent.date} transparent />
                             </div>
                        </motion.div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-slate-900 text-white py-8 text-center relative overflow-hidden">
                    <div className="relative z-10 px-6">
                        <h2 className="text-3xl font-script mb-2 text-amber-400">Thank You!</h2>
                        <p className="font-serif italic text-slate-300 mb-4 text-xs leading-relaxed max-w-xs mx-auto">
                            "Sự hiện diện của quý khách là niềm vinh hạnh của chúng tôi."
                        </p>
                        <div className="flex justify-center gap-2 text-amber-500/50">
                             <Heart size={14} fill="currentColor" />
                             <Heart size={14} fill="currentColor" />
                             <Heart size={14} fill="currentColor" />
                        </div>
                    </div>
                </footer>
                
                <div className="h-24 w-full bg-slate-900"></div>
            </div>

            <IntroOverlay onComplete={() => setIntroFinished(true)} />

            <FloatingActions 
                musicUrl={WEDDING_DATA.musicUrl} 
                startPlaying={introFinished}
                onOpenGift={() => setActiveGiftModal(true)}
                onOpenWishes={() => setActiveWishesModal(true)}
                onOpenRSVP={() => setActiveRSVPModal(true)}
            />

            <GiftModal 
                isOpen={activeGiftModal} 
                onClose={() => setActiveGiftModal(false)} 
                bankInfo={activeEvent.bankInfo}
                title={WEDDING_DATA.invitationType === 'groom' ? "Mừng cưới Nhà Trai" : "Mừng cưới Nhà Gái"}
            />
            
            <WishesModal 
                isOpen={activeWishesModal}
                onClose={() => setActiveWishesModal(false)}
            />

            <RSVPModal 
                isOpen={activeRSVPModal}
                onClose={() => setActiveRSVPModal(false)}
            />

        </div>
    </div>
  );
}

export default App;