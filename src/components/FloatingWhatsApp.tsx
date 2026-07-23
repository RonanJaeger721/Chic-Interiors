import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/mockData';

export const FloatingWhatsApp: React.FC = () => {
  const [openPopup, setOpenPopup] = useState(false);

  const options = [
    { label: 'Inquire About Wave Curtains', msg: 'Hello Chic Interiors, I am interested in S-Fold wave curtains for my space.' },
    { label: 'Request Wallpaper Catalogue', msg: 'Hello Chic Interiors, please send me your wallpaper catalogue.' },
    { label: 'Book Site Measurement Visit', msg: 'Hello Chic Interiors, I would like to book a site measurement consultation in Harare.' },
    { label: 'Motorised Smart Tracks', msg: 'Hello Chic Interiors, tell me more about your motorized track systems.' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Quick Popup Options */}
      <AnimatePresence>
        {openPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="mb-3 w-80 bg-[#0F2027] text-white rounded-3xl p-5 shadow-2xl border border-emerald-500/30 text-left relative"
          >
            <button
              onClick={() => setOpenPopup(false)}
              className="absolute top-3 right-3 p-1 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Chic Interiors WhatsApp</span>
            </div>

            <p className="text-xs text-gray-300 font-light mb-4">
              Connect instantly with our lead interior designer in Harare. How can we assist you today?
            </p>

            <div className="space-y-2">
              {options.map((opt, idx) => (
                <a
                  key={idx}
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(opt.msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-2.5 rounded-xl bg-white/10 hover:bg-emerald-600/30 text-xs font-medium text-gray-200 hover:text-white transition-colors border border-white/5 flex items-center justify-between group"
                >
                  <span>{opt.label}</span>
                  <Send className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <button
        onClick={() => setOpenPopup(!openPopup)}
        className="relative group p-4 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white/20"
        title="Chat on WhatsApp +263 77 382 4395"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-[#0F2027] animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-[#0F2027]" />
        <MessageSquare className="w-6 h-6 fill-white" />
      </button>

    </div>
  );
};
