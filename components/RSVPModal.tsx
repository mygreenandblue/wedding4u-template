import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, UserCheck, UserX } from 'lucide-react';

interface RSVPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RSVPModal: React.FC<RSVPModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    attending: 'yes', // 'yes' | 'no' | 'maybe'
    guests: 1
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Simulate sending data
    console.log("RSVP Data:", formData);

    setIsSent(true);
    setTimeout(() => {
        setIsSent(false);
        setFormData({ name: '', phone: '', attending: 'yes', guests: 1 });
        onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
          >
            <div className="bg-wedding-gold p-4 flex justify-between items-center text-white">
              <h3 className="font-serif text-xl font-bold">Xác nhận tham dự</h3>
              <button onClick={onClose} className="p-1 hover:bg-white/20 rounded">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
                {isSent ? (
                    <div className="flex flex-col items-center justify-center py-8 text-green-600">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 animate-bounce">
                            <CheckCircle size={32} />
                        </div>
                        <p className="font-bold text-lg text-center">Đã gửi xác nhận!</p>
                        <p className="text-sm text-gray-500 text-center mt-2">Hẹn gặp bạn trong ngày vui nhé.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Attendance Selection */}
                        <div className="grid grid-cols-2 gap-3 mb-2">
                            <button
                                type="button"
                                onClick={() => setFormData({...formData, attending: 'yes'})}
                                className={`p-3 rounded-lg border flex flex-col items-center gap-2 transition-all ${
                                    formData.attending === 'yes' 
                                    ? 'bg-green-50 border-green-500 text-green-700 ring-1 ring-green-500' 
                                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                            >
                                <UserCheck size={24} />
                                <span className="text-xs font-bold uppercase">Sẽ tham dự</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({...formData, attending: 'no'})}
                                className={`p-3 rounded-lg border flex flex-col items-center gap-2 transition-all ${
                                    formData.attending === 'no' 
                                    ? 'bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500' 
                                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                            >
                                <UserX size={24} />
                                <span className="text-xs font-bold uppercase">Không thể tham dự</span>
                            </button>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Tên của bạn</label>
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold outline-none"
                                placeholder="VD: Nguyễn Văn A"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Số điện thoại</label>
                                <input 
                                    type="tel" 
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold outline-none"
                                    placeholder="0909..."
                                />
                            </div>
                            
                            {formData.attending === 'yes' && (
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Số người</label>
                                    <select 
                                        value={formData.guests}
                                        onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value)})}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold outline-none bg-white"
                                    >
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <option key={num} value={num}>{num} người</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>

                        <button 
                            type="submit"
                            className="mt-2 bg-wedding-gold text-white font-bold py-3 rounded-lg hover:bg-yellow-600 transition-colors shadow-md active:scale-95 flex items-center justify-center gap-2"
                        >
                            <Send size={18} /> Gửi xác nhận
                        </button>
                    </form>
                )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RSVPModal;