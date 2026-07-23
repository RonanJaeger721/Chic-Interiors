import React from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

interface HeroProps {
  onOpenBookModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBookModal }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-28 pb-20"
    >
      {/* Background Image with Slow Parallax Zoom and Lighter Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.25, 1, 0.5, 1] }}
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
          alt="Chic Interiors"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Lighter high-transparency veil for maximum elegance */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/40 backdrop-blur-[0.5px]" />
      </div>

      {/* Ultra-Minimalist Centered Hero Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center text-white py-12">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs font-medium tracking-[0.35em] uppercase text-amber-100/90 mb-6 drop-shadow-sm"
        >
          Bespoke Window Coverings
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-tight mb-6 drop-shadow-md"
        >
          Tailored Luxury for Your Home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-sm sm:text-base text-gray-100 font-light leading-relaxed mb-10 max-w-lg mx-auto drop-shadow-sm"
        >
          Custom curtains, blinds, and wallpapers designed and installed with precision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex justify-center"
        >
          <button
            onClick={onOpenBookModal}
            className="inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold tracking-widest text-[#0F2027] uppercase bg-white hover:bg-amber-50 rounded-full transition-all duration-300 shadow-lg hover:scale-[1.02]"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Book Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

