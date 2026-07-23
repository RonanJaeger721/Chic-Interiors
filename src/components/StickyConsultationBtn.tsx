import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

interface StickyConsultationBtnProps {
  onOpenBookModal: () => void;
}

export const StickyConsultationBtn: React.FC<StickyConsultationBtnProps> = ({ onOpenBookModal }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <button
        onClick={onOpenBookModal}
        className="px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] shadow-2xl hover:scale-105 transition-all duration-300 border border-white/20 flex items-center space-x-2"
      >
        <Calendar className="w-4 h-4 text-amber-300" />
        <span className="hidden sm:inline">Book Consultation</span>
        <span className="sm:hidden">Consult</span>
      </button>
    </div>
  );
};
