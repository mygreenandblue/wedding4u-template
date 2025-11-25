import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check } from 'lucide-react';
import { BankInfo } from '../types';

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  groom: BankInfo;
  bride: BankInfo;
}

const GiftModal: React.FC<GiftModalProps> = ({ isOpen, onClose, groom, bride }) => {
  const [selectedSide, setSelectedSide] = useState<'groom' | 'bride'>('groom');
  const [copied, setCopied] = React.useState(false);

  const activeBank = selectedSide === 'groom' ? groom : bride;

  // Generate VietQR Link
  // Format: https://img.vietqr.io/image/[BANK_ID]-[ACCOUNT_NO]-[TEMPLATE].png?amount=&addInfo=&accountName=
  const qrUrl = `https://img.vietqr.io/image/${activeBank.bankId}-${activeBank.accountNo}-compact2.jpg?accountName=${encodeURIComponent(activeBank.accountName)}&addInfo=${encodeURIComponent("Mung cuoi")}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeBank.accountNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
            {/* Header */}
            <div className="bg-pink-500 p-4 flex justify-between items-center text-white">
              <h3 className="font-serif text-xl font-bold">Hộp Mừng Cưới</h3>
              <button onClick={onClose} className="p-1 hover:bg-white/20 rounded">
                <X size={24} />
              </button>
            </div>

            {/* Side Selection Tabs */}
            <div className="flex w-full border-b border-gray-100">
                <button 
                    onClick={() => setSelectedSide('groom')}
                    className={`flex-1 py-3 text-sm font-bold uppercase transition-colors ${selectedSide === 'groom' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    Nhà Trai
                </button>
                <button 
                    onClick={() => setSelectedSide('bride')}
                    className={`flex-1 py-3 text-sm font-bold uppercase transition-colors ${selectedSide === 'bride' ? 'text-pink-600 border-b-2 border-pink-600 bg-pink-50/50' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    Nhà Gái
                </button>
            </div>

            {/* Body */}
            <div className="p-6 flex flex-col items-center">
              <div className="bg-white p-2 rounded-lg shadow-inner border border-gray-200 mb-4">
                <img 
                    src={qrUrl} 
                    alt="QR Code" 
                    className="w-48 h-48 object-contain" 
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/200?text=${activeBank.bankId}`;
                    }}
                />
              </div>

              <div className="w-full space-y-3 text-center">
                <p className="font-semibold text-gray-800">{activeBank.bankName}</p>
                <p className="text-gray-500 text-sm">Chủ tài khoản: <span className="uppercase text-gray-900 font-bold">{activeBank.accountName}</span></p>
                
                <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg border border-gray-200">
                    <span className="font-mono text-lg font-bold text-gray-800 tracking-wider">
                        {activeBank.accountNo}
                    </span>
                    <button 
                        onClick={handleCopy}
                        className={`ml-2 p-2 rounded-full transition-colors ${copied ? 'bg-green-100 text-green-600' : 'hover:bg-gray-200 text-gray-600'}`}
                    >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 text-center text-xs text-gray-500 border-t">
               Quét mã QR hoặc sao chép STK để gửi quà mừng
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GiftModal;