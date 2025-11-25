
import React, { useState, useEffect } from 'react';
import { MapPin, Heart, Calendar as CalendarIcon, Clock, Facebook, MessageCircle, Video, Copyright } from 'lucide-react';
import IntroOverlay from './components/IntroOverlay';
import FloatingActions from './components/FloatingActions';
import Countdown from './components/Countdown';
import Calendar from './components/Calendar';
import Gallery from './components/Gallery';
import GiftModal from './components/GiftModal';
import WishesModal from './components/WishesModal';
import RSVPModal from './components/RSVPModal';
import FallingHearts from './components/FallingHearts';
import { WEDDING_DATA, CONTACT_LINKS } from './constants';
import { motion } from 'framer-motion';

const SectionTitle = ({ children, icon: Icon, className = "", light = false }: { children?: React.ReactNode, icon?: React.ElementType, className?: string, light?: boolean }) => (
  <div className={`flex flex-col items-center mb-6 text-center px-4 ${className}`}>
    {Icon && <Icon className={`${light ? 'text-amber-300' : 'text-pink-600'} mb-2`} size={24} />}
    <h2 className={`text-3xl md:text-4xl font-script ${light ? 'text-white' : 'text-pink-700'} font-bold`}>{children}</h2>
    <div className={`w-20 h-0.5 ${light ? 'bg-amber-300' : 'bg-pink-400'} mt-2 rounded-full opacity-60`}></div>
  </div>
);

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [activeGiftModal, setActiveGiftModal] = useState(false);
  const [activeWishesModal, setActiveWishesModal] = useState(false);
  const [activeRSVPModal, setActiveRSVPModal] = useState(false);

  const handleIntroComplete = () => {
    setIntroFinished(true);
  };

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

  const EventCard = ({ title, event, delay, isBride }: { title: string, event: any, delay: number, isBride?: boolean }) => (
    <motion.div 
        className="bg-white rounded-xl shadow-xl overflow-hidden border border-pink-100 relative h-full flex flex-col"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay }}
        viewport={{ once: true }}
    >
        {/* Decorative Top Border */}
        <div className={`h-2 w-full bg-gradient-to-r ${isBride ? 'from-pink-300 via-pink-500 to-pink-300' : 'from-blue-300 via-blue-500 to-blue-300'}`}></div>

        <div className="p-6 flex flex-col items-center gap-4 text-center relative z-10 flex-1">
            {/* Event Title */}
            <h3 className={`text-xl font-serif font-bold ${isBride ? 'text-pink-600' : 'text-blue-600'} uppercase tracking-wide border-b border-gray-100 pb-3 w-full`}>
                {title}
            </h3>
            
            {/* Date & Time */}
            <div className="flex flex-col items-center gap-1 py-2">
                <div className="flex items-center gap-2 text-pink-700 font-bold text-3xl font-serif">
                    <Clock size={24} />
                    <span>{event.time}</span>
                </div>
                <p className="text-lg font-semibold text-slate-700">{formatDate(event.date)}</p>
                <p className="text-sm text-slate-500 italic font-serif">({event.lunarDate})</p>
            </div>

            {/* Location */}
            <div className="w-full bg-pink-50 p-4 rounded-lg border border-pink-100 flex-1 flex flex-col justify-center">
                <p className="font-bold text-slate-900 text-lg mb-1" style={{ textWrap: 'balance' }}>{event.location}</p>
                <p className="text-slate-600 text-sm leading-snug" style={{ textWrap: 'balance' }}>{event.address}</p>
            </div>
            
            <a 
                href={event.mapLink} 
                target="_blank" 
                rel="noreferrer"
                className="mt-2 flex items-center justify-center gap-2 w-full py-3 bg-slate-800 text-white hover:bg-slate-900 rounded-lg text-sm font-bold uppercase tracking-wider transition-all shadow-lg active:scale-95"
            >
                <MapPin size={16} /> Xem bản đồ
            </a>
        </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-pink-50 flex justify-center items-center font-sans">
        
        {/* Mobile View Container */}
        <div className="relative w-full max-w-[480px] h-[100dvh] bg-pink-50 shadow-2xl overflow-hidden">
            
            {/* Global Effects */}
            <FallingHearts />

            <div 
                className={`absolute inset-0 w-full h-full overflow-x-hidden scroll-smooth ${introFinished ? 'overflow-y-auto' : 'overflow-hidden'}`}
                id="main-scroll-container"
            >
                {/* 1. Hero Section */}
                <header className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black py-20">
                    <motion.div
                        className="absolute inset-0 z-0"
                        initial={{ opacity: 0 }}
                        animate={introFinished ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5 }}
                    >
                         <motion.div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ 
                              backgroundImage: `url(https://tuart.net/wp-content/uploads/2023/06/354432963_658537296092208_5303673363126062752_n.jpg)` 
                            }}
                            animate={{ scale: [1, 1.05] }}
                            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                        />
                        <div className="absolute inset-0 bg-black/50" />
                    </motion.div>
                    
                    <div className="relative z-20 text-center text-white px-6 flex flex-col items-center w-full">
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={introFinished ? { y: 0, opacity: 1 } : {}}
                            transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
                            className="w-full flex flex-col items-center"
                        >
                            {/* Save The Date - Moved Top */}
                            <h2 className="text-4xl md:text-5xl font-script text-pink-300 font-bold mb-6 drop-shadow-md">
                                Save The Date
                            </h2>

                            {/* Invitation Context */}
                            <div className="mb-4 space-y-2">
                                <h3 className="text-xs md:text-sm font-sans uppercase tracking-[0.2em] text-white/90" style={{ textWrap: 'balance' }}>
                                    Trân trọng kính mời quý&nbsp;khách
                                </h3>
                                <p className="text-sm font-serif italic text-white/80" style={{ textWrap: 'balance' }}>
                                    Tới dự bữa tiệc thân mật mừng hạnh&nbsp;phúc
                                </p>
                            </div>

                            {/* Names */}
                            <div className="relative inline-block mb-8">
                                <h1 className="text-5xl md:text-6xl font-script leading-tight drop-shadow-xl relative z-10 text-white">
                                {WEDDING_DATA.groom.name} <br />
                                <span className="text-2xl font-serif italic text-pink-300">&</span> <br />
                                {WEDDING_DATA.bride.name}
                                </h1>
                            </div>

                            {/* Description & Image */}
                            <div className="max-w-xs mx-auto">
                                <p className="text-sm font-serif italic text-white/90 leading-relaxed mb-6 border-t border-b border-white/20 py-4" style={{ textWrap: 'balance' }}>
                                    "Như hai dòng sông tìm về với biển cả, tình yêu đã dẫn lối chúng mình tìm thấy nhau giữa dòng đời vội&nbsp;vã. <br/>
                                    Từ hôm nay, chúng mình sẽ cùng nhau vun đắp một tổ ấm, nơi có tiếng cười, sự sẻ chia và những yêu thương vô điều&nbsp;kiện."
                                </p>
                                
                                <div className="w-32 h-32 mx-auto rounded-full border-4 border-white/30 overflow-hidden shadow-2xl">
                                    <img 
                                        src="https://tuart.net/wp-content/uploads/2019/10/72736340_2430030130612468_6477815197845356544_o.jpg" 
                                        alt="Couple" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                        </motion.div>
                    </div>

                    <div className="absolute bottom-6 z-20 w-full flex justify-center">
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

                {/* 2. Couple Info */}
                <section className="py-12 max-w-7xl mx-auto bg-pink-50 relative overflow-hidden">
                    
                    <div className="flex flex-col gap-10 px-6 mt-4">
                        {/* Groom */}
                        <motion.div 
                            className="flex items-center gap-4"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                             <div className="w-[45%] aspect-[3/4] relative shadow-xl rounded-lg overflow-hidden border-2 border-white">
                                <img 
                                    src={WEDDING_DATA.groom.image} 
                                    alt="Groom" 
                                    className="w-full h-full object-cover" 
                                />
                             </div>
                             <div className="w-[55%] pl-2">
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
                             <div className="w-[45%] aspect-[3/4] relative shadow-xl rounded-lg overflow-hidden border-2 border-white">
                                <img 
                                    src={WEDDING_DATA.bride.image} 
                                    alt="Bride" 
                                    className="w-full h-full object-cover" 
                                />
                             </div>
                             <div className="w-[55%] pr-2">
                                <h3 className="text-3xl font-script text-slate-800 mb-2">{WEDDING_DATA.bride.name}</h3>
                                <p className="font-serif text-slate-600 text-xs leading-relaxed">
                                    Con ông: <strong className="text-slate-900 block">{WEDDING_DATA.bride.father}</strong>
                                    Con bà: <strong className="text-slate-900 block">{WEDDING_DATA.bride.mother}</strong>
                                </p>
                             </div>
                        </motion.div>
                    </div>
                </section>

                {/* 3. Time & Location */}
                <section className="py-12 px-4 bg-white relative">
                    <SectionTitle icon={MapPin}>Thời gian & Địa điểm</SectionTitle>

                    {/* Cards Container */}
                    <div className="flex flex-col gap-8">
                        <EventCard 
                            title="Lễ Thành Hôn (Nhà Trai)" 
                            event={WEDDING_DATA.groomEvent} 
                            delay={0} 
                        />
                        <EventCard 
                            title="Lễ Vu Quy (Nhà Gái)" 
                            event={WEDDING_DATA.brideEvent} 
                            delay={0.2}
                            isBride
                        />
                    </div>
                </section>

                {/* 4. Calendar & Countdown (Moved UP) */}
                <section className="relative py-16 min-h-[500px] flex flex-col items-center justify-center overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                         <div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ 
                              backgroundImage: `url(https://tuart.net/wp-content/uploads/2023/06/353405758_658537959425475_8205930407970763678_n.jpg)` 
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-gray-900/80"></div>
                    </div>

                    <div className="relative z-10 w-full px-4 flex flex-col items-center gap-8">
                        {/* Animated Countdown Section */}
                        <motion.div 
                            className="w-full text-center"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            <SectionTitle icon={Clock} light>Cùng đếm ngược</SectionTitle>
                            
                            <motion.div 
                                className="text-white mt-2"
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <Countdown targetDate={WEDDING_DATA.groomEvent.date} transparent />
                            </motion.div>
                        </motion.div>
                        
                        <motion.div 
                            className="w-full max-w-sm"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                            viewport={{ once: true }}
                        >
                             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-500">
                                <Calendar dateStr={WEDDING_DATA.groomEvent.date} transparent />
                             </div>
                        </motion.div>
                    </div>
                </section>

                {/* 5. Gallery (Moved DOWN) */}
                <section className="py-12 bg-pink-50">
                    <Gallery images={WEDDING_DATA.gallery} />
                </section>

                {/* 6. Thank You Section */}
                <section className="relative h-[600px] flex items-center justify-center text-center overflow-hidden group">
                    <div className="absolute inset-0 z-0">
                        <motion.div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ 
                                backgroundImage: `url(https://tuart.net/wp-content/uploads/2023/06/354212959_658537286092209_1078443889105297109_n.jpg)` 
                            }}
                            initial={{ scale: 1 }}
                            whileInView={{ scale: 1.1 }}
                            transition={{ duration: 10, ease: "linear" }}
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                    </div>

                    <motion.div 
                        className="relative z-10 px-6 py-10 bg-white/10 backdrop-blur-sm rounded-2xl mx-4 border border-white/20 shadow-2xl"
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 1.0, ease: "easeOut" }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <Heart className="text-red-500 mx-auto mb-4 animate-pulse" fill="currentColor" size={40} />
                        <h2 className="text-4xl md:text-5xl font-script mb-4 text-white drop-shadow-lg">Thank You!</h2>
                        <p className="font-serif italic text-white/90 text-sm leading-relaxed max-w-xs mx-auto drop-shadow-md" style={{ textWrap: 'balance' }}>
                            "Sự hiện diện của quý khách là niềm vinh hạnh lớn lao đối với gia đình chúng tôi. Xin chân thành cảm&nbsp;ơn!"
                        </p>
                        <div className="mt-6 font-script text-3xl font-bold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                            {WEDDING_DATA.groom.name} & {WEDDING_DATA.bride.name}
                        </div>
                    </motion.div>
                </section>

                {/* Footer */}
                <footer className="bg-slate-900 text-white py-6 px-4 flex flex-col items-center relative z-10">
                    <div className="mb-3 flex flex-col items-center">
                         <div className="flex items-center gap-2 text-pink-400 mb-2">
                            <span className="font-script text-2xl font-bold">Wedding4u</span>
                         </div>
                         <p className="text-slate-400 text-[10px]">Elegant Wedding Solutions</p>
                    </div>

                    <div className="flex gap-6 mb-4">
                        <a href={CONTACT_LINKS.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white">
                            <Facebook size={16} />
                        </a>
                        <a href={CONTACT_LINKS.tiktok} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-black hover:border border-white transition-colors text-white">
                            <Video size={16} />
                        </a>
                        <a href={CONTACT_LINKS.zalo} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-500 transition-colors text-white">
                            <MessageCircle size={16} />
                        </a>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-slate-500 uppercase tracking-widest">
                        <Copyright size={10} />
                        <span>Designed by Wedding4u</span>
                    </div>
                </footer>
                
                <div className="h-24 w-full bg-slate-900"></div>
            </div>

            <IntroOverlay onComplete={handleIntroComplete} />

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
                groom={WEDDING_DATA.groomEvent.bankInfo}
                bride={WEDDING_DATA.brideEvent.bankInfo}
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
